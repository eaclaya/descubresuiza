# 🚀 Quick Start - Descubre Suiza API

## Opción 1: Usando el Script de Inicialización (Recomendado)

```bash
cd api-service
./init.sh
```

Este script automáticamente:
- ✅ Copia el archivo .env
- ✅ Construye y levanta los contenedores Docker
- ✅ Instala las dependencias de Composer
- ✅ Genera la application key
- ✅ Configura los directorios de storage
- ✅ Ejecuta las migraciones de base de datos
- ✅ Limpia los cachés

## Opción 2: Paso a Paso Manual

### 1. Copiar Variables de Entorno
```bash
cd api-service
cp .env.example .env
```

### 2. Editar .env (Opcional)
Puedes editar el archivo `.env` para configurar:
- Credenciales de base de datos
- Claves de Stripe
- URLs del frontend

### 3. Levantar Contenedores
```bash
docker-compose up -d --build
```

Esto puede tardar unos minutos la primera vez.

### 4. Instalar Dependencias
```bash
docker-compose exec php composer install
```

### 5. Generar Application Key
```bash
docker-compose exec php php artisan key:generate
```

### 6. Ejecutar Migraciones
```bash
docker-compose exec php php artisan migrate
```

### 7. Crear Usuario Admin (Filament)
```bash
docker-compose exec php php artisan make:filament-user
```

Sigue las instrucciones para crear tu usuario administrador.

## 🎯 Verificar que Todo Funciona

### Verificar API
```bash
curl http://localhost:8000/api/v1/tours
```

### Verificar Contenedores
```bash
docker-compose ps
```

Deberías ver todos los servicios "Up":
- descubresuiza-nginx
- descubresuiza-php
- descubresuiza-postgres
- descubresuiza-redis
- descubresuiza-queue
- descubresuiza-scheduler
- descubresuiza-horizon

## 📍 URLs Importantes

- **API**: http://localhost:8000/api/v1
- **Admin Panel**: http://localhost:8000/admin
- **Health Check**: http://localhost:8000/up

## 🔧 Comandos Útiles

### Ver Logs
```bash
# Todos los servicios
docker-compose logs -f

# Solo PHP
docker-compose logs -f php

# Solo PostgreSQL
docker-compose logs -f postgres
```

### Acceder al Contenedor PHP
```bash
docker-compose exec php sh
```

### Ejecutar Comandos Artisan
```bash
docker-compose exec php php artisan [comando]
```

Ejemplos:
```bash
docker-compose exec php php artisan route:list
docker-compose exec php php artisan migrate:status
docker-compose exec php php artisan cache:clear
```

### Ejecutar Tests
```bash
docker-compose exec php php artisan test
```

### Detener Servicios
```bash
docker-compose down
```

### Reiniciar un Servicio
```bash
docker-compose restart php
```

## 🗄️ Acceso Directo a la Base de Datos

### Usando Docker
```bash
docker-compose exec postgres psql -U postgres -d descubresuiza
```

### Desde tu Máquina (si tienes psql instalado)
```bash
psql -h localhost -p 5432 -U postgres -d descubresuiza
```

Contraseña por defecto: `secret` (definida en .env)

## 🐛 Solución de Problemas

### Error: Puerto 8000 ya en uso
```bash
# Cambiar el puerto en docker-compose.yml
ports:
  - "8001:80"  # Cambia 8000 por 8001
```

### Error: Cannot connect to database
```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps postgres

# Ver logs de PostgreSQL
docker-compose logs postgres

# Reiniciar PostgreSQL
docker-compose restart postgres
```

### Error: Permission denied en storage
```bash
docker-compose exec php chown -R www-data:www-data storage bootstrap/cache
docker-compose exec php chmod -R 775 storage bootstrap/cache
```

### Limpiar Todo y Empezar de Nuevo
```bash
docker-compose down -v
docker-compose up -d --build
./init.sh
```

## 📊 Seeders (Datos de Prueba)

Si quieres poblar la base de datos con datos de prueba:

```bash
docker-compose exec php php artisan db:seed
```

## 🔄 Actualizar Código

Después de hacer cambios en el código:

```bash
# Reiniciar PHP
docker-compose restart php

# Si cambiaste rutas o config
docker-compose exec php php artisan route:clear
docker-compose exec php php artisan config:clear

# Si cambiaste migraciones
docker-compose exec php php artisan migrate
```

## 🛑 Detener Todo

```bash
docker-compose down

# Para eliminar también los volúmenes (base de datos)
docker-compose down -v
```

## 🆘 Ayuda

Si encuentras problemas:

1. Verifica los logs: `docker-compose logs -f`
2. Verifica que todos los servicios estén corriendo: `docker-compose ps`
3. Revisa el archivo `.env` para configuraciones incorrectas
4. Consulta el README.md para más detalles

## 🎉 ¡Listo!

Tu API de Descubre Suiza está corriendo. Ahora puedes:

- Acceder al admin panel en http://localhost:8000/admin
- Hacer peticiones a la API en http://localhost:8000/api/v1
- Integrar con tu frontend React

**Siguiente paso**: Configurar tu frontend React para consumir esta API.
