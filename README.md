# Descubre Suiza

Full-stack tour booking application built with React + Laravel.

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Laravel 11 + PHP 8.2
- **Database**: PostgreSQL 16
- **Cache/Queue**: Redis 7
- **Development**: Docker Compose
- **Production**: Traditional LAMP Stack (no Docker)

## 📦 Project Structure

```
descubresuiza/
├── api/                    # Laravel Backend
│   ├── app/
│   ├── database/
│   ├── routes/
│   └── docker-compose.dev.yml
├── src/                    # React Frontend
├── public/
├── .github/workflows/      # CI/CD
└── DEPLOYMENT.md          # Production deployment guide
```

---

## 🚀 Development Setup

### Prerequisites

- Node.js 20+ and npm
- Docker and Docker Compose
- Git

### 1. Clone Repository

```bash
git clone <YOUR_GIT_URL>
cd descubresuiza
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Configure environment variables
# Edit .env and set:
# VITE_API_URL=http://localhost:8082/api/v1
# VITE_APP_URL=http://localhost:5173
# VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### 3. Backend Setup (Docker)

```bash
cd api

# Copy environment file
cp .env.example .env

# Edit .env with development values:
# DB_CONNECTION=pgsql
# DB_HOST=postgres
# DB_PORT=5432
# DB_DATABASE=descubresuiza
# DB_USERNAME=postgres
# DB_PASSWORD=secret
# REDIS_HOST=redis
# STRIPE_SECRET_KEY=sk_test_...

# Start Docker containers
docker compose -f docker-compose.dev.yml up -d --build

# Wait for services to be ready (15-20 seconds)
sleep 15

# Install Composer dependencies
docker compose -f docker-compose.dev.yml exec php composer install

# Generate application key
docker compose -f docker-compose.dev.yml exec php php artisan key:generate

# Create storage directories
docker compose -f docker-compose.dev.yml exec php mkdir -p storage/framework/{sessions,views,cache}
docker compose -f docker-compose.dev.yml exec php mkdir -p storage/logs
docker compose -f docker-compose.dev.yml exec php mkdir -p storage/app/public
docker compose -f docker-compose.dev.yml exec php mkdir -p bootstrap/cache

# Set permissions
docker compose -f docker-compose.dev.yml exec php chown -R www-data:www-data storage bootstrap/cache

# Run migrations
docker compose -f docker-compose.dev.yml exec php php artisan migrate

# Create storage symlink
docker compose -f docker-compose.dev.yml exec php php artisan storage:link

# Clear cache
docker compose -f docker-compose.dev.yml exec php php artisan config:clear
docker compose -f docker-compose.dev.yml exec php php artisan cache:clear
```

### 4. Create Admin User

```bash
docker compose -f docker-compose.dev.yml exec php php artisan make:filament-user
```

### 5. Access Application

- **Frontend**: http://localhost:5173
- **API**: http://localhost:8082/api/v1
- **Admin Panel**: http://localhost:8082/admin
- **Mailpit** (Email testing): http://localhost:8025

### Common Development Commands

```bash
# View logs
docker compose -f docker-compose.dev.yml logs -f php

# Stop services
docker compose -f docker-compose.dev.yml down

# Restart services
docker compose -f docker-compose.dev.yml restart

# Run artisan commands
docker compose -f docker-compose.dev.yml exec php php artisan [command]

# Run migrations
docker compose -f docker-compose.dev.yml exec php php artisan migrate

# Create new migration
docker compose -f docker-compose.dev.yml exec php php artisan make:migration [name]

# Run seeders
docker compose -f docker-compose.dev.yml exec php php artisan db:seed

# Access database
docker compose -f docker-compose.dev.yml exec postgres psql -U postgres descubresuiza
```

---

## 🌐 Production Setup

### Prerequisites

- Ubuntu 22.04+ server
- Root or sudo access
- Domain name configured (e.g., descubresuiza.com, api.descubresuiza.com)

### 1. Install Required Software

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install PHP 8.2 and extensions
sudo apt install -y php8.2 php8.2-fpm php8.2-pgsql php8.2-mbstring \
  php8.2-xml php8.2-curl php8.2-zip php8.2-redis php8.2-bcmath php8.2-gd

# Verify PostgreSQL extension is loaded (CRITICAL for Laravel)
php -m | grep pgsql
# Should show: pdo_pgsql and pgsql

# If not found, restart PHP-FPM
sudo systemctl restart php8.2-fpm

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib
sudo -u postgres createuser descubresuiza_user
sudo -u postgres createdb descubresuiza_prod -O descubresuiza_user
sudo -u postgres psql -c "ALTER USER descubresuiza_user PASSWORD 'SECURE_PASSWORD_HERE';"

# Install Redis
sudo apt install -y redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server

# Install Nginx
sudo apt install -y nginx

# Install Node.js (for frontend build)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Supervisor (for queue workers)
sudo apt install -y supervisor
```

### 2. Setup Application Directories

```bash
# Create directories
sudo mkdir -p /var/www/descubresuiza/{api,frontend}
sudo chown -R $USER:$USER /var/www/descubresuiza

# Clone repository (replace with your actual GitHub URL)
cd /var/www/descubresuiza
git clone https://github.com/YOUR_USERNAME/descubresuiza.git temp
mv temp/api api
rm -rf temp

# Verify the setup
ls -la /var/www/descubresuiza/api
# Should show: composer.json, artisan, app/, database/, etc.

# IMPORTANT: The directory /var/www/descubresuiza/api must exist
# before GitHub Actions can deploy. This is a ONE-TIME setup.
```

### 3. Configure API

```bash
cd /var/www/descubresuiza/api

# Copy and configure environment
cp .env.example .env
nano .env

# Configure production values:
# APP_ENV=production
# APP_DEBUG=false
# APP_URL=https://api.descubresuiza.com
# DB_HOST=localhost
# DB_DATABASE=descubresuiza_prod
# DB_USERNAME=descubresuiza_user
# DB_PASSWORD=YOUR_SECURE_PASSWORD
# REDIS_HOST=127.0.0.1
# STRIPE_SECRET_KEY=sk_live_...
# AWS_ACCESS_KEY_ID=...
# AWS_SECRET_ACCESS_KEY=...

# Install dependencies
composer install --no-interaction --optimize-autoloader --no-dev

# Generate application key
php artisan key:generate

# Set permissions
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache

# Run migrations
php artisan migrate --force

# Create storage link
php artisan storage:link

# Optimize for production
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize
```

### 4. Configure Nginx

Create `/etc/nginx/sites-available/api.descubresuiza.com`:

```nginx
server {
    listen 80;
    server_name api.descubresuiza.com;
    root /var/www/descubresuiza/api/public;
    index index.php;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Create `/etc/nginx/sites-available/descubresuiza.com`:

```nginx
server {
    listen 80;
    server_name descubresuiza.com www.descubresuiza.com;
    root /var/www/descubresuiza/frontend/current;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

Enable sites:

```bash
sudo ln -s /etc/nginx/sites-available/api.descubresuiza.com /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/descubresuiza.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Setup SSL Certificates

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d descubresuiza.com -d api.descubresuiza.com
```

### 6. Configure Supervisor (Queue Workers)

Create `/etc/supervisor/conf.d/descubresuiza-worker.conf`:

```ini
[program:descubresuiza-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/descubresuiza/api/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/var/www/descubresuiza/api/storage/logs/worker.log
stopwaitsecs=3600
```

Start supervisor:

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start descubresuiza-worker:*
```

### 7. Setup Cron for Laravel Scheduler

```bash
sudo crontab -e

# Add this line:
* * * * * cd /var/www/descubresuiza/api && php artisan schedule:run >> /dev/null 2>&1
```

### 8. Build and Deploy Frontend

```bash
cd /var/www/descubresuiza
git clone <YOUR_GIT_URL> temp

cd temp
npm ci

# Build with production environment variables
VITE_API_URL=https://api.descubresuiza.com \
VITE_APP_URL=https://descubresuiza.com \
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_... \
npm run build

# Deploy
mkdir -p /var/www/descubresuiza/frontend/current
cp -r dist/* /var/www/descubresuiza/frontend/current/
chmod -R 755 /var/www/descubresuiza/frontend/current

# Cleanup
cd ..
rm -rf temp
```

---

## 🔄 Automated Deployment (GitHub Actions)

This project uses GitHub Actions for automatic deployment when pushing to `main` branch.

### Required GitHub Secrets

Go to **GitHub → Settings → Secrets and variables → Actions** and add:

#### Infrastructure
- `SSH_HOST` - Your server IP or domain
- `SSH_USER` - SSH username (e.g., deploy, ubuntu)
- `SSH_PRIVATE_KEY` - SSH private key (full content)
- `SSH_PORT` - SSH port (defaults to 22)

#### Frontend Environment
- `VITE_API_URL` - https://api.descubresuiza.com
- `VITE_APP_URL` - https://descubresuiza.com
- `VITE_STRIPE_PUBLISHABLE_KEY` - pk_live_...

### How It Works

The workflow automatically detects what changed:
- Changes in `api/**` → Deploy API
- Changes in `src/**`, `public/**`, etc. → Deploy Frontend
- Changes in both → Deploy both in parallel

**Typical deployment time:**
- API: 3-5 minutes
- Frontend: 2-3 minutes

### Manual Deployment

You can trigger deployment manually:
1. Go to **GitHub → Actions → Deploy to Production**
2. Click **Run workflow**
3. Select `main` branch
4. Click **Run workflow**

For complete deployment documentation, see [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🐛 Troubleshooting

### Development Issues

**Containers not starting:**
```bash
docker compose -f api/docker-compose.dev.yml logs
docker compose -f api/docker-compose.dev.yml down -v
docker compose -f api/docker-compose.dev.yml up -d --build
```

**Database connection issues:**
```bash
docker compose -f api/docker-compose.dev.yml exec postgres psql -U postgres
# Verify database exists: \l
# Verify user: \du
```

**Permission issues:**
```bash
docker compose -f api/docker-compose.dev.yml exec php chown -R www-data:www-data storage bootstrap/cache
```

### Production Issues

**API not responding:**
```bash
sudo systemctl status php8.2-fpm
sudo systemctl restart php8.2-fpm
tail -f /var/www/descubresuiza/api/storage/logs/laravel.log
```

**Queue not processing:**
```bash
sudo supervisorctl status descubresuiza-worker:*
sudo supervisorctl restart descubresuiza-worker:*
tail -f /var/www/descubresuiza/api/storage/logs/worker.log
```

**Database issues:**
```bash
sudo systemctl status postgresql
psql -h localhost -U descubresuiza_user descubresuiza_prod
```

**Frontend not updating:**
```bash
ls -lht /var/www/descubresuiza/frontend/current/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 📝 Environment Variables

### Frontend (.env)

```env
VITE_API_URL=http://localhost:8082/api/v1  # or https://api.descubresuiza.com
VITE_APP_URL=http://localhost:5173         # or https://descubresuiza.com
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...    # or pk_live_...
```

### Backend (api/.env)

**Development:**
```env
APP_ENV=local
APP_DEBUG=true
DB_HOST=postgres
DB_DATABASE=descubresuiza
DB_USERNAME=postgres
DB_PASSWORD=secret
REDIS_HOST=redis
MAIL_HOST=mailpit
STRIPE_SECRET_KEY=sk_test_...
```

**Production:**
```env
APP_ENV=production
APP_DEBUG=false
DB_HOST=localhost
DB_DATABASE=descubresuiza_prod
DB_USERNAME=descubresuiza_user
DB_PASSWORD=SECURE_PASSWORD
REDIS_HOST=127.0.0.1
MAIL_MAILER=ses
STRIPE_SECRET_KEY=sk_live_...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

## 🧪 Testing

```bash
# Frontend tests
npm run test

# Backend tests
cd api
docker compose -f docker-compose.dev.yml exec php php artisan test
```

---

## 📚 Additional Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Complete production deployment guide
- [Stripe Configuration](./api/STRIPE_CONFIGURATION.md)
- [Stripe Webhook Setup](./api/STRIPE_WEBHOOK_SETUP.md)

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes and commit: `git commit -m "feat: add new feature"`
3. Push to branch: `git push origin feature/my-feature`
4. Create Pull Request

---

## 📄 License

[Your License Here]
