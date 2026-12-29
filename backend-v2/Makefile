.PHONY: help tidy build run-auth docker-up docker-down

help:
	@echo "Available commands:"
	@echo "  tidy       - go mod tidy"
	@echo "  build      - build auth service"
	@echo "  run-auth   - run auth service locally"
	@echo "  docker-up  - start infrastructure + services"
	@echo "  docker-down- stop"

tidy:
	go mod tidy

build:
	go build -o ./bin/auth-service ./auth-service/cmd

run-auth:
	go run ./auth-service/cmd

docker-up:
	docker compose up -d --build

docker-down:
	docker compose down