#!/usr/bin/env bash
# This script uses the composer image to scaffold a Laravel app into backend/app
set -e
if [ -d "./backend/app" ] && [ -f "./backend/app/artisan" ]; then
  echo "Laravel app already exists in backend/app"
  exit 0
fi
echo "Creating backend/app using composer create-project..."
docker run --rm -v "$(pwd)/backend":/app composer:2.6 create-project laravel/laravel app --no-interaction
echo "Laravel app created at backend/app"
