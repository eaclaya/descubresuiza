# Descubre Suiza

Laravel + PostgreSQL API + React SPA for tour bookings.

## 📦 Stack

* **Backend**: Laravel 11 + PHP 8.3 + PostgreSQL
* **Frontend**: React + TypeScript + Vite
* **Dev**: Docker Compose

---

## 🚀 Local Development

### Prerequisites

* Docker & Docker Compose
* Node.js 20+

### PHP Extensions Required

The following PHP extensions are required for the application:

| Extension | Purpose |
|-----------|---------|
| `pdo` | Database abstraction layer |
| `pdo_pgsql` | PostgreSQL PDO driver |
| `pgsql` | PostgreSQL native driver |
| `mbstring` | Multibyte string handling |
| `xml` | XML parsing (SimpleXML, DOM) |
| `curl` | HTTP client requests |
| `zip` | ZIP archive handling |
| `redis` | Redis cache/queue driver |
| `bcmath` | Arbitrary precision math |
| `gd` | Image processing (with freetype & jpeg) |
| `intl` | Internationalization |
| `exif` | Image metadata reading |
| `pcntl` | Process control (queue workers) |
| `opcache` | PHP bytecode caching |
| `fileinfo` | File MIME type detection |
| `openssl` | Encryption & SSL support |
| `ctype` | Character type checking |
| `tokenizer` | PHP token parsing |
| `filter` | Data filtering |
| `posix` | POSIX functions (queue workers) |

> **Note**: For Docker development, all extensions are pre-installed in the Dockerfile. For production server setup, the `server-setup.sh` script installs all required extensions automatically.

### Setup

#### Option A: Docker Compose (Recommended)

This runs the entire stack (React frontend + Laravel API + PostgreSQL + Redis + Mailpit) in Docker containers.

```bash
# 1. Clone the repository
git clone <YOUR_REPO_URL>
cd descubresuiza

# 2. Copy environment files
cp .env.example .env
cp api/.env.example api/.env

# 3. Build and start the containers
docker compose up -d

# 4. Initialize the Laravel application
docker compose exec php composer install
docker compose exec php php artisan key:generate
docker compose exec php php artisan migrate
docker compose exec php php artisan make:filament-user

# Access URLs:
# - Frontend: http://localhost:5175
# - Laravel API: http://localhost:8082/api/v1
# - Admin Panel: http://localhost:8082/admin
# - Mailpit Web UI: http://localhost:8028
```

#### Option B: Manual Host Setup

If you prefer to run the services on your host machine without Docker:

```bash
# 1. Clone
git clone <YOUR_REPO_URL>
cd descubresuiza

# 2. Frontend
npm install
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:8082/api/v1
npm run dev
# → http://localhost:5175 (or port configured in vite.config.ts)

# 3. Backend
cd api
cp .env.example .env
# Edit .env: DB_HOST=localhost, etc.
# Run your local PostgreSQL, Redis, and run:
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

---

## 🌐 Production Deployment

### One-Time Server Setup

**1. Create a deploy user (recommended)**

```bash
sudo adduser deploy
sudo usermod -aG sudo deploy
```

**2. SSH to the server and setup the folder**

```bash
ssh deploy@your-server-ip
mkdir -p /var/www/descubresuiza
```

**3. Add your SSH key files for GitHub Actions**

You must create the private and public key files for the `deploy` user on the server if they don't exist:

```bash
# Switch to deploy user
sudo -i -u deploy

# Create .ssh folder if not exists
mkdir -p ~/.ssh
chmod 700 ~/.ssh

# Create private key (id_ed25519)
nano ~/.ssh/id_ed25519
# Paste the private key content
chmod 600 ~/.ssh/id_ed25519

# Create public key (id_ed25519.pub)
nano ~/.ssh/id_ed25519.pub
# Paste the corresponding public key
chmod 644 ~/.ssh/id_ed25519.pub

# Add GitHub to known_hosts to avoid verification prompts
ssh-keyscan github.com >> ~/.ssh/known_hosts
chmod 644 ~/.ssh/known_hosts
```

> Make sure the private key matches the public key registered in GitHub Actions secrets.

**4. Copy the server setup script and run**

```bash
scp server-setup.sh deploy@your-server-ip:~
ssh deploy@your-server-ip
bash server-setup.sh
```

The script will:

* Install PHP 8.3, PostgreSQL, Redis, Nginx, Supervisor
* Clone your repository (fresh if deleted)
* Setup Laravel
* Configure Nginx for API and frontend
* Setup queue workers and cron
* Install SSL certificates

---

### GitHub Actions (Automated Deployment)

**Setup GitHub Secrets:**

Go to **Settings → Secrets → Actions** and add:

```
SSH_HOST=your-server-ip
SSH_USER=deploy
SSH_PRIVATE_KEY=<your-ssh-private-key>
VITE_API_URL=https://api.descubresuiza.com
VITE_APP_URL=https://descubresuiza.com
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

**Deploy:**

```bash
git push origin main
```

GitHub Actions will automatically:

1. Clone the repo if it doesn’t exist, or pull latest changes
2. Set the `origin` remote safely
3. Install composer dependencies
4. Run migrations
5. Build React app
6. Deploy to production

---

## 🗑️ Environment Variables

### Frontend (.env)

```env
VITE_API_URL=http://localhost:8082/api/v1
VITE_APP_URL=http://localhost:5175
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Backend (api/.env)

```env
APP_ENV=local  # or production
DB_HOST=postgres  # or localhost in production
DB_DATABASE=descubresuiza
DB_USERNAME=postgres  # or descubresuiza_user in production
DB_PASSWORD=secret
REDIS_HOST=redis  # or 127.0.0.1 in production
STRIPE_SECRET_KEY=sk_test_...  # or sk_live_... in production
```

---

## 🔧 Common Commands

### Development (Docker Compose)

```bash
# Start all containers in the background
docker compose up -d

# Stop all containers
docker compose down

# Stop all containers and remove volumes (reset database)
docker compose down -v

# View logs for all or specific services
docker compose logs -f
docker compose logs -f frontend
docker compose logs -f php

# Run artisan commands inside the PHP container
docker compose exec php php artisan migrate
docker compose exec php php artisan test
```

### Production (SSH)

```bash
# Deploy manually
cd /var/www/descubresuiza/api

git fetch origin
git reset --hard origin/main

composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan queue:restart
sudo systemctl restart php8.3-fpm

# Check status
sudo systemctl status php8.3-fpm
sudo systemctl status nginx
sudo supervisorctl status descubresuiza-worker:*

# View logs
tail -f /var/www/descubresuiza/api/storage/logs/laravel.log
sudo tail -f /var/log/nginx/error.log
```

---

## 🐛 Troubleshooting

### Development

```bash
docker compose -f api/docker-compose.dev.yml down -v
docker compose -f api/docker-compose.dev.yml up -d --build
```

### Production

**API 500 error:**

```bash
cd /var/www/descubresuiza/api
sudo chown -R www-data:www-data storage bootstrap/cache
php artisan config:clear
tail -f storage/logs/laravel.log
```

**Queue not working:**

```bash
sudo supervisorctl restart descubresuiza-worker:*
tail -f storage/logs/worker.log
```

---

## 📚 Documentation

* API Endpoints: Check `api/routes/api.php`
* Admin Panel: `/admin` (Filament)
* Stripe: See `api/STRIPE_CONFIGURATION.md`

---


