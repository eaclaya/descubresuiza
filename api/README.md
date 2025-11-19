# Descubre Suiza - Laravel API

Backend API for the Descubre Suiza tour booking platform, built with Laravel 12, PostgreSQL, Stripe payments, and Docker.

## Features

- **RESTful API** with Laravel 12
- **PostgreSQL** database
- **Stripe** payment integration
- **Filament** admin dashboard
- **Laravel Sanctum** authentication
- **Docker** containerization
- **Redis** caching and queues
- **Comprehensive API documentation**

## Tech Stack

- **Backend**: Laravel 12.x
- **Database**: PostgreSQL 16
- **Cache/Queue**: Redis 7
- **Payment**: Stripe
- **Admin Panel**: Filament 3.x
- **Authentication**: Laravel Sanctum
- **Containerization**: Docker & Docker Compose

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Git

### Installation

**Opción 1: Script Automático (Recomendado)**

```bash
cd api
./init.sh
```

Este script configura todo automáticamente.

**Opción 2: Manual**

1. Copiar variables de entorno:

```bash
cp .env.example .env
```

2. Editar `.env` con tus credenciales (opcional para desarrollo):

```env
DB_DATABASE=descubresuiza
DB_USERNAME=postgres
DB_PASSWORD=secret

STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
```

3. Levantar contenedores:

```bash
docker-compose up -d --build
```

4. Instalar dependencias:

```bash
docker-compose exec php composer install
```

5. Generar application key:

```bash
docker-compose exec php php artisan key:generate
```

6. Ejecutar migraciones:

```bash
docker-compose exec php php artisan migrate
```

7. Crear usuario admin:

```bash
docker-compose exec php php artisan make:filament-user
```

📖 **Ver guía detallada**: [QUICKSTART.md](./QUICKSTART.md)

## API Endpoints

### Base URL

```
Development: http://localhost:8000/api/v1
Production: https://api.descubresuiza.com/api/v1
```

### Authentication

```http
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
GET    /api/v1/auth/user
```

### Tours

```http
GET    /api/v1/tours
GET    /api/v1/tours/featured
GET    /api/v1/tours/{slug}
```

### Orders (Protected)

```http
GET    /api/v1/orders
POST   /api/v1/orders
GET    /api/v1/orders/{orderNumber}
PUT    /api/v1/orders/{orderNumber}/cancel
```

### Payments (Protected)

```http
POST   /api/v1/payments/create-intent
```

### Testimonials

```http
GET    /api/v1/testimonials
POST   /api/v1/testimonials
```

### Contact & Quotes

```http
POST   /api/v1/contact
POST   /api/v1/quotes
```

### Webhooks

```http
POST   /webhooks/stripe
```

## Development

### Running Tests

```bash
docker-compose exec php php artisan test
```

### Code Formatting

```bash
docker-compose exec php ./vendor/bin/pint
```

### Clear Cache

```bash
docker-compose exec php php artisan cache:clear
docker-compose exec php php artisan config:clear
docker-compose exec php php artisan route:clear
```

### Access Containers

```bash
# PHP Container
docker-compose exec php sh

# PostgreSQL
docker-compose exec postgres psql -U postgres -d descubresuiza

# Redis
docker-compose exec redis redis-cli
```

## Stripe Webhook Testing

### Using Stripe CLI

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local endpoint
stripe listen --forward-to localhost:8000/webhooks/stripe

# Trigger test events
stripe trigger payment_intent.succeeded
```

## Database Schema

### Main Tables

- `users` - User authentication
- `profiles` - User profiles
- `user_roles` - RBAC
- `tours` - Tour catalog
- `tour_images` - Tour images
- `tour_itineraries` - Tour itineraries
- `orders` - Customer orders
- `order_items` - Order line items
- `payments` - Payment records
- `testimonials` - Customer reviews
- `contact_forms` - Contact submissions
- `admin_quotes` - Quote requests
- `notifications` - User notifications
- `security_events` - Audit logs

## Admin Dashboard

Access Filament admin panel:

```
URL: http://localhost:8000/admin
```

## Production Deployment

### Build Production Image

```bash
docker-compose -f docker-compose.prod.yml build
```

### Run Migrations

```bash
docker-compose exec php php artisan migrate --force
```

### Optimize for Production

```bash
docker-compose exec php php artisan config:cache
docker-compose exec php php artisan route:cache
docker-compose exec php php artisan view:cache
docker-compose exec php composer install --optimize-autoloader --no-dev
```

## Security

- All API endpoints use HTTPS in production
- CSRF protection enabled
- Rate limiting configured
- SQL injection prevention via Eloquent ORM
- XSS protection headers
- Stripe webhook signature verification
- Environment variables for sensitive data

## Monitoring

- **Laravel Telescope** (development): http://localhost:8000/telescope
- **Laravel Horizon** (queues): http://localhost:8000/horizon
- **Logs**: `storage/logs/laravel.log`

## Support

For issues and questions:

- GitHub Issues: [descubresuiza/issues](https://github.com/descubresuiza/issues)
- Documentation: [API_MIGRATION_PLAN.md](../claudedocs/API_MIGRATION_PLAN.md)

## License

Proprietary - Descubre Suiza © 2024
