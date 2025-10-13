package middleware

import (
	"log"
	"time"

	"github.com/gin-gonic/gin"
)

func RequestLogger() gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()

		method := c.Request.Method
		path := c.Request.URL.Path
		clientIP := c.ClientIP()
		userAgent := c.Request.UserAgent()

		log.Printf("[INFO] START %s %s | IP: %s", method, path, clientIP)

		c.Next()

		statusCode := c.Writer.Status()
		duration := time.Since(start)

		var level string
		switch {
		case statusCode >= 500:
			level = "ERROR"
		case statusCode >= 400:
			level = "WARN"
		case statusCode >= 300:
			level = "INFO"
		default:
			level = "INFO"
		}

		log.Printf("[%s] END %s %s | IP: %s | Status: %d | Duration: %s | UserAgent: %s", level, method, path, clientIP, statusCode, duration, userAgent)

		if len(c.Errors) > 0 {
			for _, err := range c.Errors {
				log.Printf("[%s] ERROR %s %s | IP: %s | Status: %d | Duration: %s | UserAgent: %s | Error: %s", level, method, path, clientIP, statusCode, duration, userAgent, err.Error())
			}
		}
	}
}
