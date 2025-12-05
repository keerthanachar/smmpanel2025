DEPLOYING TO CPANEL (OVERVIEW)
------------------------------
1) Frontend:
   - Run 'npm run build' inside frontend (locally or in node container)
   - Upload contents of frontend/dist (or /dist) to cPanel public_html (or subdomain doc root)

2) Backend (Laravel):
   - Upload backend/app contents to a folder on cPanel (e.g., /home/username/laravel)
   - Set the domain/subdomain document root to /home/username/laravel/public
   - Use cPanel Terminal to run:
       composer install --no-dev --optimize-autoloader
       php artisan key:generate
       php artisan migrate --force
   - Set up Cron (Laravel scheduler and queue worker):
       * * * * * cd /home/username/laravel && php artisan schedule:run >> /dev/null 2>&1
       * * * * * cd /home/username/laravel && php artisan queue:work database --once --tries=3 >> /home/username/laravel/storage/logs/queue.log 2>&1

If you need, I can generate a detailed cPanel step-by-step tailored to your hosting provider.
