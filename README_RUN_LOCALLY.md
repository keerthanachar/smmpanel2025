SMM Panel — Starter (Dockerized Laravel + React)
=================================================

WHAT THIS ZIP CONTAINS
-----------------------
- docker-compose.yml       : orchestrates services (php-fpm, nginx, mysql, node for frontend build)
- backend/setup-laravel.sh : helper script that will create a fresh Laravel app in ./backend/app using composer (runs inside container)
- backend/nginx.conf       : nginx site config to serve Laravel (php-fpm) and static frontend
- frontend/                : Vite + React starter (source)
- README_RUN_LOCALLY.md    : you're reading it

IMPORTANT
---------
This starter uses Docker. You will need:
- Docker Desktop (Windows/Mac) or Docker & docker-compose (Linux)
- Internet connection (to download images and composer packages)

QUICK STEPS (run locally)
-------------------------
1. Install Docker:
   - Windows/Mac: https://www.docker.com/get-started
   - Linux: install docker & docker-compose via your distro packages

2. Open a terminal in the folder where you extracted this zip.

3. Create the Laravel app files (this step uses the official composer image to scaffold Laravel into ./backend/app).
   Run:
     chmod +x backend/setup-laravel.sh
     ./backend/setup-laravel.sh

   This will run `composer create-project laravel/laravel app` inside a temporary container and populate backend/app.

4. Start services with docker-compose:
     docker compose up --build

   This builds/starts:
     - php (php-fpm) for Laravel app
     - nginx (reverse proxy)
     - mysql (database)
     - node (for frontend dev if you want)

5. Open your browser:
   - Laravel app (API & backend) will be available at http://localhost
   - Frontend dev server (if you run it separately) will be at http://localhost:5173 (see instructions)

NOTES
-----
- After step 3 you must update backend/app/.env to set DB credentials:
    DB_CONNECTION=mysql
    DB_HOST=mysql
    DB_PORT=3306
    DB_DATABASE=smm_db
    DB_USERNAME=smm_user
    DB_PASSWORD=smm_pass

- Run migrations inside php container once containers are up:
    docker compose exec php bash
    cd /var/www/app
    php artisan key:generate
    php artisan migrate --force

- For local development you may prefer to run the frontend dev server:
    cd frontend
    npm install
    npm run dev
  Then update frontend/.env to point API_BASE_URL to http://localhost/api

DEPLOY TO CPANEL (outline)
-------------------------
- Build frontend static: in frontend folder run `npm run build` and upload contents of dist/ to public_html (or subdomain doc root).
- For Laravel backend, you can upload the `backend/app` folder to your cPanel account and set document root to backend/app/public. Use composer on cPanel or run composer install locally and upload vendor/ (or use cPanel terminal to run composer install).
- Configure .env DB settings to use cPanel MySQL and set up cron entries as described in the project's docs generated after scaffolding.

If you're not comfortable with Docker/local setup, reply and I will give a step-by-step guided walkthrough tailored to your OS.
