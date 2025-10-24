package main

import (
	"fmt"
	"log"
	"net/http"

	"minilang/api"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	// Create router
	r := mux.NewRouter()

	// API routes
	apiRouter := r.PathPrefix("/api").Subrouter()
	apiRouter.HandleFunc("/parse", api.ParseHandler).Methods("POST", "OPTIONS")
	apiRouter.HandleFunc("/evaluate", api.EvaluateHandler).Methods("POST", "OPTIONS")
	apiRouter.HandleFunc("/health", api.HealthHandler).Methods("GET")

	// Setup CORS
	c := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:5173", "http://localhost:3000"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"*"},
		AllowCredentials: true,
	})

	// Wrap router with CORS
	handler := c.Handler(r)

	fmt.Println("🚀 MiniLang Backend Server starting on :8080")
	fmt.Println("📝 API endpoints:")
	fmt.Println("   POST /api/parse - Parse MiniLang code")
	fmt.Println("   POST /api/evaluate - Execute MiniLang code")
	fmt.Println("   GET  /api/health - Health check")
	fmt.Println("🌐 CORS enabled for Vite frontend (port 5173)")

	log.Fatal(http.ListenAndServe(":8080", handler))
}