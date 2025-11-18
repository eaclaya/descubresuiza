# ✅ Setup Completado - Descubre Suiza API

## Estado Actual

La API Laravel está **completamente funcional** y lista para usar.

### ✅ Servicios Activos

```bash
docker-compose -f docker-compose.dev.yml ps
```

- **nginx** - Servidor web (puerto 8000)
- **php** - PHP-FPM 8.3
- **postgres** - PostgreSQL 16
- **redis** - Redis 7

### ✅ Endpoints Funcionando

- **Root**: http://localhost:8000
  ```json
  {"name":"Descubre Suiza API","version":"1.0.0","status":"active"}
  ```

- **Tours**: http://localhost:8000/api/v1/tours
  ```json
  {"data":[],"links":{...},"meta":{...}}
  ```

### ✅ Base de Datos

Todas las migraciones ejecutadas correctamente:

- ✅ users, profiles, user_roles
- ✅ tours, tour_images, tour_itineraries
- ✅ orders, order_items, payments
- ✅ testimonials, contact_forms, admin_quotes
- ✅ notifications, security_events

## Próximos Pasos

### 1. Crear Usuario Admin

```bash
docker-compose -f docker-compose.dev.yml exec php php artisan make:filament-user
```

Esto te permitirá acceder al panel de administración en:
- http://localhost:8000/admin

### 2. Poblar Datos de Prueba (Opcional)

```bash
docker-compose -f docker-compose.dev.yml exec php php artisan db:seed
```

### 3. Probar la API

**Registro de usuario:**
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Listar tours:**
```bash
curl http://localhost:8000/api/v1/tours
```

### 4. Configurar Stripe

Edita el archivo `.env` y agrega tus claves de Stripe:

```env
STRIPE_SECRET_KEY=sk_test_tu_clave_secreta
STRIPE_PUBLISHABLE_KEY=pk_test_tu_clave_publica
STRIPE_WEBHOOK_SECRET=whsec_tu_webhook_secret
```

Luego reinicia los contenedores:
```bash
docker-compose -f docker-compose.dev.yml restart
```

### 5. Para Producción

Cuando estés listo para producción con queues y scheduler:

```bash
# Detener desarrollo
docker-compose -f docker-compose.dev.yml down

# Iniciar producción
docker-compose up -d
```

Esto iniciará todos los servicios incluyendo:
- Queue workers
- Scheduler (cron jobs)
- Laravel Horizon

## Comandos Útiles

### Ver Logs
```bash
docker-compose -f docker-compose.dev.yml logs -f php
docker-compose -f docker-compose.dev.yml logs -f nginx
```

### Ejecutar Comandos Artisan
```bash
docker-compose -f docker-compose.dev.yml exec php php artisan [comando]
```

Ejemplos:
```bash
# Ver rutas
docker-compose -f docker-compose.dev.yml exec php php artisan route:list

# Estado de migraciones
docker-compose -f docker-compose.dev.yml exec php php artisan migrate:status

# Limpiar caché
docker-compose -f docker-compose.dev.yml exec php php artisan cache:clear
```

### Acceder a la Base de Datos
```bash
docker-compose -f docker-compose.dev.yml exec postgres psql -U postgres -d descubresuiza
```

### Acceder al Contenedor PHP
```bash
docker-compose -f docker-compose.dev.yml exec php sh
```

### Detener Todo
```bash
docker-compose -f docker-compose.dev.yml down
```

## Estructura de Archivos Principales

```
api-service/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Api/V1/        # Controladores API
│   │   │   └── WebhookController.php
│   │   ├── Requests/          # Validación
│   │   └── Resources/         # API Resources
│   ├── Models/                # Modelos Eloquent
│   └── Services/              # Lógica de negocio
├── database/
│   └── migrations/            # Migraciones
├── routes/
│   ├── api.php               # Rutas API
│   └── webhooks.php          # Rutas webhooks
└── docker/
    ├── nginx/                # Configuración Nginx
    └── php/                  # Configuración PHP

```

## Endpoints Disponibles

### Autenticación
- `POST /api/v1/auth/register` - Registro
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/logout` - Logout (requiere auth)
- `GET /api/v1/auth/user` - Usuario actual (requiere auth)

### Tours (Público)
- `GET /api/v1/tours` - Listar tours
- `GET /api/v1/tours/featured` - Tours destacados
- `GET /api/v1/tours/{slug}` - Detalle de tour

### Órdenes (Requiere auth)
- `GET /api/v1/orders` - Mis órdenes
- `POST /api/v1/orders` - Crear orden
- `GET /api/v1/orders/{orderNumber}` - Detalle de orden
- `PUT /api/v1/orders/{orderNumber}/cancel` - Cancelar orden

### Pagos (Requiere auth)
- `POST /api/v1/payments/create-intent` - Crear payment intent

### Testimonios
- `GET /api/v1/testimonials` - Listar testimonios
- `POST /api/v1/testimonials` - Crear testimonio

### Contacto (Público)
- `POST /api/v1/contact` - Enviar formulario de contacto
- `POST /api/v1/quotes` - Solicitar cotización

### Webhooks
- `POST /webhooks/stripe` - Webhook de Stripe

## Soporte

- **Documentación completa**: Ver [README.md](./README.md)
- **Guía de inicio rápido**: Ver [QUICKSTART.md](./QUICKSTART.md)
- **Plan de migración**: Ver [../claudedocs/API_MIGRATION_PLAN.md](../claudedocs/API_MIGRATION_PLAN.md)

---

**¡Tu API está lista para el desarrollo! 🚀**
