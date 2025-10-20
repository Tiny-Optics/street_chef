package server

import (
	"net/http"

	"backend/internal/handlers"
	"backend/internal/middleware"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func (s *Server) RegisterRoutes() http.Handler {
	r := gin.Default()

	//apply global rate limiter
	r.Use(middleware.RateLimitMiddleware(middleware.GlobalLimiter))
	//apply request logger
	r.Use(middleware.RequestLogger())

	r.Use(cors.New(cors.Config{
		// Allow requests from any origin on local network for mobile development
		AllowOriginFunc: func(origin string) bool {
			// Allow localhost (for web testing)
			// Allow any IP address on local network (for mobile testing)
			return true // In production, restrict this to specific domains
		},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"},
		AllowHeaders:     []string{"Accept", "Authorization", "Content-Type"},
		AllowCredentials: true, // Enable cookies/auth
	}))

	//auth handeler
	authHandler := handlers.NewAuthHandler(s.db.GetDB())

	r.GET("/", s.HelloWorldHandler)

	r.GET("/health", s.healthHandler)

	api := r.Group("/api/")
	{
		auth := api.Group("/auth")
		auth.Use(middleware.RateLimitMiddleware(middleware.AuthLimiter))
		{
			auth.POST("/register", authHandler.Register)
			auth.POST("/login", authHandler.Login)
		}
	}

	return r
}

func (s *Server) HelloWorldHandler(c *gin.Context) {
	resp := make(map[string]string)
	resp["message"] = "Hello World"

	c.JSON(http.StatusOK, resp)
}

func (s *Server) healthHandler(c *gin.Context) {
	c.JSON(http.StatusOK, s.db.Health())
}
