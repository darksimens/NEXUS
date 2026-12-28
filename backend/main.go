package main

import (
	"fmt"
	"log"
	"net/http"
	db "nexus/backend/internal/database"
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "NEXUS backend is running")
}

func statusHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "NEXUS API is operational")
}

func main() {
	database, err := db.Open("./data/nexus.db")

	if err != nil {
		log.Fatal(err)
	}

	defer database.Close()

	err = db.CreateSchema(database)

	if err != nil {
		log.Fatal(err)
	}

	mux := http.NewServeMux()

	mux.HandleFunc("GET /health", healthHandler)
	mux.HandleFunc("GET /api/v1/status", statusHandler)

	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatal(err)
	}
}
