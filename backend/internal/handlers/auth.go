package handlers

import (
	"backend/internal/auth"
	"backend/internal/models"
	"context"
	"errors"
	"log"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
)

// RegisterRequest represents the registration request body
type RegisterRequest struct {
	Email     string `json:"email" binding:"required,email"`
	Phone     string `json:"phone" binding:"required"`
	Password  string `json:"password" binding:"required,min=8"`
	FirstName string `json:"first_name" binding:"required"`
	LastName  string `json:"last_name" binding:"required"`
	Role      string `json:"role" binding:"required,oneof=eater chef admin"`
}

// AuthResponse represents the authentication response
type AuthResponse struct {
	AccessToken  string      `json:"access_token"`
	RefreshToken string      `json:"refresh_token"`
	User         UserProfile `json:"user"`
}

// UserProfile is a safe user representation (no sensitive data)
type UserProfile struct {
	ID            string  `json:"id"`
	Email         string  `json:"email"`
	Phone         string  `json:"phone"`
	FirstName     string  `json:"first_name"`
	LastName      string  `json:"last_name"`
	Role          string  `json:"role"`
	ProfilePhoto  *string `json:"profile_photo,omitempty"`
	EmailVerified bool    `json:"email_verified"`
	CreatedAt     string  `json:"created_at"`
}

func userToProfile(user *models.User) UserProfile {
	return UserProfile{
		ID:            user.ID.Hex(),
		Email:         user.Email,
		Phone:         user.Phone,
		FirstName:     user.FirstName,
		LastName:      user.LastName,
		Role:          user.Role,
		ProfilePhoto:  user.ProfilePhoto,
		EmailVerified: user.EmailVerified,
		CreatedAt:     user.CreatedAt.Format(time.RFC3339),
	}
}

type AuthHandler struct {
	db *mongo.Database
}

func NewAuthHandler(db *mongo.Database) *AuthHandler {
	return &AuthHandler{db: db}
}

func (h *AuthHandler) Register(c *gin.Context) {
	var req RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Invalid request data",
			"details": err.Error(),
		})
		return
	}

	//check if email or phone number already exist
	usersCollection := h.db.Collection("users")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	var existingUser models.User
	err := usersCollection.FindOne(ctx, bson.M{"$or": []bson.M{{"email": req.Email}, {"phone": req.Phone}}}).Decode(&existingUser)
	if err == nil {
		//user exists in database
		c.JSON(http.StatusConflict, gin.H{
			"error": "Email/Phone already registered",
		})
		return
	}
	if err != mongo.ErrNoDocuments {
		//we have some other databse error
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Database error",
			"details": err.Error(),
		})
		return
	}

	passwordHash, err := models.HashPassword(req.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "failed to process password",
		})
		return
	}

	user := &models.User{
		Email:        req.Email,
		Phone:        req.Phone,
		PasswordHash: passwordHash,
		FirstName:    req.FirstName,
		LastName:     req.LastName,
		Role:         req.Role,
	}

	user.BeforeCreate()

	result, err := usersCollection.InsertOne(ctx, user)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "failed to add user to database",
		})
		return
	}

	user.ID = result.InsertedID.(primitive.ObjectID)
	//generate jwt token
	accessToken, err := auth.GenerateAccessToken(user.ID.Hex(), user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "failed to generate access token",
			"details": err.Error(),
		})
		return
	}

	refreshToken, err := auth.GenerateRefreshToken(user.ID.Hex())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to generate refresh token",
			"details": err.Error(),
		})
		return
	}

	refreshExpiry := time.Now().Add(168 * time.Hour)
	user.AddRefreshToken(refreshToken, refreshExpiry)

	_, err = usersCollection.UpdateOne(
		ctx,
		bson.M{"_id": user.ID},
		bson.M{"$set": bson.M{"refresh_tokens": user.RefreshTokens}},
	)
	if err != nil {
		// Token generation succeeded but storing failed
		// Still return success to user
		// They can refresh later if needed
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Registration successful",
		"data": AuthResponse{
			AccessToken:  accessToken,
			RefreshToken: refreshToken,
			User:         userToProfile(user),
		},
	})
}

//Login handlers

type LoginRequest struct {
	Email    *string `json:"email"`
	Phone    *string `json:"phone"`
	Password string  `json:"password" binding:"required,min=8"`
}

func (r *LoginRequest) Validate() error {
	if (r.Email == nil || *r.Email == "") && (r.Phone == nil || *r.Phone == "") {
		return errors.New("email or phone is required")
	}

	return nil
}

func (h *AuthHandler) Login(c *gin.Context) {

	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "invalid request data",
			"details": err.Error(),
		})
		return
	}

	if err := req.Validate(); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	usersCollection := h.db.Collection("users")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	//build mongo db query with $or operator
	query := bson.M{}
	orConditions := []bson.M{}
	if req.Email != nil && *req.Email != "" {
		orConditions = append(orConditions, bson.M{"email": *req.Email})
	}

	if req.Phone != nil && *req.Phone != "" {
		orConditions = append(orConditions, bson.M{"phone": *req.Phone})
	}

	query["$or"] = orConditions

	var user models.User

	err := usersCollection.FindOne(ctx, query).Decode(&user)
	if err != nil {
		if err == mongo.ErrNoDocuments {
			c.JSON(http.StatusUnauthorized, gin.H{
				"error": "Invalid credentials",
			})
			return
		}
		//this is a database error
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Database error",
			"details": err.Error(),
		})
		return
	}

	if !user.CheckPassword(req.Password) {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "invalid credentials",
		})
		return
	}

	if !user.CanLogin() {
		if user.IsSuspended {
			c.JSON(http.StatusForbidden, gin.H{
				"error":  "Account is suspended",
				"reason": user.SuspensionReason,
			})
			return
		}

		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Account inactive",
		})
		return
	}

	accessToken, err := auth.GenerateAccessToken(user.ID.Hex(), user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "could not generate access token",
			"details": err.Error(),
		})
		return
	}

	refreshToken, err := auth.GenerateRefreshToken(user.ID.Hex())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "could not generate refresh token",
			"details": err.Error(),
		})
		return
	}

	//update user and add refresh token
	user.UpdateLastLogin()
	user.RemoveExpiredTokens()
	refreshExpiry := time.Now().Add(168 * time.Hour)
	user.AddRefreshToken(refreshToken, refreshExpiry)

	//update in database
	_, err = usersCollection.UpdateOne(
		ctx,
		bson.M{"_id": user.ID},
		bson.M{
			"$set": bson.M{
				"last_login":     user.LastLogin,
				"refresh_tokens": user.RefreshTokens,
				"updated_at":     time.Now(),
			},
		},
	)

	if err != nil {
		//token generation succeeded but update failed
		//still allow login, tokens will work
		log.Printf("Failed to update user login info: %v", err)
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login successful",
		"data": AuthResponse{
			AccessToken:  accessToken,
			RefreshToken: refreshToken,
			User:         userToProfile(&user),
		},
	})
}
