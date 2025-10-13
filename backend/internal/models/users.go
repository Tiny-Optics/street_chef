package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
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
