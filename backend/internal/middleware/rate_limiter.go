package middleware

import (
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ulule/limiter/v3"
	ginmiddleware "github.com/ulule/limiter/v3/drivers/middleware/gin"
	"github.com/ulule/limiter/v3/drivers/store/memory"
)

var (
	// Global limiter for general endpoints
	// "100 requests per 15 minutes per IP"
	GlobalLimiter = createLimiter(100, 15*time.Minute)

	// Strict limiter for auth endpoints (prevent brute force)
	// "5 requests per 15 minutes per IP"
	AuthLimiter = createLimiter(5, 15*time.Minute)

	// Generous limiter for public browsing
	// "200 requests per 15 minutes per IP"
	PublicLimiter = createLimiter(200, 15*time.Minute)

	// File upload limiter (prevent abuse)
	// "10 requests per 1 hour per IP"
	UploadLimiter = createLimiter(10, 1*time.Hour)
)

func createLimiter(limit int64, period time.Duration) *limiter.Limiter {

	store := memory.NewStore()
	rate := limiter.Rate{
		Limit:  limit,
		Period: period,
	}

	return limiter.New(store, rate)

}

func RateLimitMiddleware(limiterInstance *limiter.Limiter) gin.HandlerFunc {
	middleware := ginmiddleware.NewMiddleware(limiterInstance)
	// This returns a Gin handler function
	// When a request comes in, it will:
	// 1. Extract client IP
	// 2. Check if IP has exceeded rate limit
	// 3. Set X-RateLimit-* headers in response
	// 4. Return 429 if limit exceeded, or call c.Next() if OK
	return middleware
}
