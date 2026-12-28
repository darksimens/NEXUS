package db

import (
	"database/sql"
	"fmt"
)

func CreateSchema(database *sql.DB) error {
	_, err := database.Exec(
		`CREATE TABLE IF NOT EXISTS users (
		    id TEXT PRIMARY KEY,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
		)`)

	if err != nil {
		return fmt.Errorf("failed to create table: %w", err)
	}

	return nil
}
