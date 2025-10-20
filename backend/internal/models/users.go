package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
	"golang.org/x/crypto/bcrypt"
)

// RefreshToken represents a refresh token stored with the user
type RefreshToken struct {
	Token     string    `bson:"token" json:"token"`
	ExpiresAt time.Time `bson:"expires_at" json:"expires_at"`
	CreatedAt time.Time `bson:"created_at" json:"created_at"`
}

// User represents a user in the system (eater, chef, or admin)
type User struct {
	ID                       primitive.ObjectID `bson:"_id,omitempty" json:"id,omitempty"`
	Email                    string             `bson:"email" json:"email" binding:"required,email"`
	Phone                    string             `bson:"phone" json:"phone" binding:"required"`
	PasswordHash             string             `bson:"password_hash" json:"-"` // Never send password hash in JSON
	Role                     string             `bson:"role" json:"role" binding:"required,oneof=eater chef admin"`
	FirstName                string             `bson:"first_name" json:"first_name" binding:"required"`
	LastName                 string             `bson:"last_name" json:"last_name" binding:"required"`
	ProfilePhoto             *string            `bson:"profile_photo,omitempty" json:"profile_photo,omitempty"`
	EmailVerified            bool               `bson:"email_verified" json:"email_verified"`
	EmailVerificationToken   *string            `bson:"email_verification_token,omitempty" json:"-"`
	EmailVerificationExpires *time.Time         `bson:"email_verification_expires,omitempty" json:"-"`
	PasswordResetToken       *string            `bson:"password_reset_token,omitempty" json:"-"`
	PasswordResetExpires     *time.Time         `bson:"password_reset_expires,omitempty" json:"-"`
	RefreshTokens            []RefreshToken     `bson:"refresh_tokens" json:"-"` // Never expose refresh tokens
	IsActive                 bool               `bson:"is_active" json:"is_active"`
	IsSuspended              bool               `bson:"is_suspended" json:"is_suspended"`
	SuspensionReason         *string            `bson:"suspension_reason,omitempty" json:"suspension_reason,omitempty"`
	CreatedAt                time.Time          `bson:"created_at" json:"created_at"`
	UpdatedAt                time.Time          `bson:"updated_at" json:"updated_at"`
	LastLogin                *time.Time         `bson:"last_login,omitempty" json:"last_login,omitempty"`
}

func HashPassword(password string) (string, error) {

	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 14)
	return string(bytes), err
}

func (u *User) CheckPassword(password string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(u.PasswordHash), []byte(password))
	return err == nil
}

// adds a new refresh token to the user
func (u *User) AddRefreshToken(token string, expiresAt time.Time) {
	refreshToken := RefreshToken{
		Token:     token,
		ExpiresAt: expiresAt,
		CreatedAt: time.Now(),
	}
	u.RefreshTokens = append(u.RefreshTokens, refreshToken)
}

// removes a refresh token from the user
func (u *User) RemoveRefreshToken(token string) {
	filtered := []RefreshToken{}
	for _, rt := range u.RefreshTokens {
		if rt.Token != token {
			filtered = append(filtered, rt)
		}
	}
	u.RefreshTokens = filtered
}

// checks if a token exists and is not expired
func (u *User) HasValidRefreshToken(token string) bool {
	now := time.Now()
	for _, rt := range u.RefreshTokens {
		if rt.Token == token && rt.ExpiresAt.After(now) {
			return true
		}
	}
	return false
}

// removes expired refresh tokens
func (u *User) RemoveExpiredTokens() {
	now := time.Now()
	filtered := []RefreshToken{}
	for _, rt := range u.RefreshTokens {
		if rt.ExpiresAt.After(now) {
			filtered = append(filtered, rt)
		}
	}
	u.RefreshTokens = filtered
}

// validation helpers
// checks if user is allowed to login
func (u *User) CanLogin() bool {
	return u.IsActive && !u.IsSuspended
}

func (u *User) IsEmailVerified() bool {
	return u.EmailVerified
}

// checks if a token is expired
// Reusable for any token expiry check
func (u *User) IsTokenExpired(expiresAt *time.Time) bool {
	if expiresAt == nil {
		return false
	}
	return time.Now().After(*expiresAt)
}

func (u *User) BeforeCreate() {
	now := time.Now()
	u.CreatedAt = now
	u.UpdatedAt = now
	u.IsActive = true
	u.IsSuspended = false
	u.EmailVerified = false
	u.RefreshTokens = []RefreshToken{}
	u.LastLogin = nil
	u.SuspensionReason = nil
}

func (u *User) BeforeUpdate() {
	now := time.Now()
	u.UpdatedAt = now
}

func (u *User) UpdateLastLogin() {
	now := time.Now()
	u.LastLogin = &now
}
