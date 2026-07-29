#!/bin/bash

# One-time server setup for Descubre Suiza
# Run this ONCE on your production server

set -e

echo "🚀 Setting up Descubre Suiza production server..."

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install PHP and extensions
echo "🐘 Installing PHP 8.3..."
sudo apt install -y php8.3 php8.3-fpm php8.3-pgsql php8.3-mbstring \
  php8.3-xml php8.3-curl php8.3-zip php8.3-redis php8.3-bcmath php8.3-gd \
  php8.3-intl php8.3-opcache

# Verify PostgreSQL extension
php -m | grep pgsql || {
  echo "❌ PostgreSQL extension not loaded, restarting PHP-FPM..."
  sudo systemctl restart php8.3-fpm
}

# Install Composer
echo "📦 Installing Composer..."
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Install PostgreSQL
echo "🐘 Installing PostgreSQL..."
sudo apt install -y postgresql postgresql-contrib
sudo -u postgres createuser descubresuiza_user || echo "User already exists"
sudo -u postgres createdb descubresuiza_prod -O descubresuiza_user || echo "Database already exists"

read -sp "Enter PostgreSQL password for descubresuiza_user: " DB_PASSWORD
echo
sudo -u postgres psql -c "ALTER USER descubresuiza_user PASSWORD '$DB_PASSWORD';"

# Install Redis
echo "📦 Installing Redis..."
sudo apt install -y redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server

# Install Nginx
echo "🌐 Installing Nginx..."
sudo apt install -y nginx

# Install Node.js
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Supervisor
echo "📦 Installing Supervisor..."
sudo apt install -y supervisor

# Create directories
echo "📁 Creating application directories..."
sudo mkdir -p /var/www/descubresuiza/{api,frontend}
sudo chown -R $USER:$USER /var/www/descubresuiza

# Clone repository
echo "📥 Cloning repository..."
read -p "Enter your GitHub repository URL: " REPO_URL
cd /var/www/descubresuiza
git clone $REPO_URL repo
cp -r repo/api/* api/
rm -rf repo

# Setup Laravel
echo "🔧 Setting up Laravel..."
cd api
mkdir -p storage/framework/{cache,sessions,views}
mkdir -p storage/app/public storage/logs bootstrap/cache
cp .env.example .env

echo ""
echo "⚠️  IMPORTANT: Edit the .env file now with your production values"
echo "Press Enter when ready to edit..."
read
nano .env

composer install --no-dev --optimize-autoloader
php artisan key:generate
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache
php artisan migrate --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Configure Nginx for API
echo "🌐 Configuring Nginx for API..."
sudo tee /etc/nginx/sites-available/api > /dev/null <<'EOF'
server {
    listen 80;
    server_name api.descubresuiza.com;
    root /var/www/descubresuiza/api/public;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
EOF

# Configure Nginx for Frontend
echo "🌐 Configuring Nginx for Frontend..."
sudo tee /etc/nginx/sites-available/frontend > /dev/null <<'EOF'
server {
    listen 80;
    server_name descubresuiza.com www.descubresuiza.com;
    root /var/www/descubresuiza/frontend;
    index index.html;

    location = /admin {
        return 301 https://api.descubresuiza.com/admin;
    }

    location = /admin/ {
        return 301 https://api.descubresuiza.com/admin;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF

# Enable sites
sudo ln -sf /etc/nginx/sites-available/api /etc/nginx/sites-enabled/
sudo ln -sf /etc/nginx/sites-available/frontend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Configure Supervisor
echo "👷 Configuring Supervisor for queue workers..."
sudo tee /etc/supervisor/conf.d/descubresuiza.conf > /dev/null <<'EOF'
[program:descubresuiza-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/descubresuiza/api/artisan queue:work --sleep=3 --tries=3
autostart=true
autorestart=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/var/www/descubresuiza/api/storage/logs/worker.log
EOF

sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start descubresuiza-worker:*

# Setup cron
echo "⏰ Setting up Laravel scheduler..."
(sudo crontab -l 2>/dev/null; echo "* * * * * cd /var/www/descubresuiza/api && php artisan schedule:run >> /dev/null 2>&1") | sudo crontab -

# SSL certificates
echo "🔒 Setting up SSL certificates..."
sudo apt install -y certbot python3-certbot-nginx
read -p "Install SSL certificates now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    read -p "Enter your domain (e.g., descubresuiza.com): " DOMAIN
    sudo certbot --nginx -d $DOMAIN -d api.$DOMAIN
fi

echo ""
echo "✅ Server setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Commit your local changes: git add . && git commit -m 'setup'"
echo "2. Push to GitHub: git push origin main"
echo "3. Setup GitHub secrets for deployment"
echo ""
echo "🌐 Your application should be accessible at:"
echo "   Frontend: http://descubresuiza.com"
echo "   API: http://api.descubresuiza.com"
