#!/bin/bash

echo "🚀 Inicializando Descubre Suiza API..."

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "docker-compose.yml" ]; then
    echo -e "${RED}❌ Error: docker-compose.yml no encontrado. Ejecuta este script desde el directorio api-service${NC}"
    exit 1
fi

# Paso 1: Copiar archivo de entorno si no existe
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}📋 Copiando archivo de entorno...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✅ Archivo .env creado${NC}"
else
    echo -e "${YELLOW}⚠️  .env ya existe, saltando...${NC}"
fi

# Paso 2: Levantar contenedores (solo los básicos para setup)
echo -e "${YELLOW}🐳 Construyendo y levantando contenedores Docker...${NC}"
docker-compose -f docker-compose.dev.yml up -d --build

# Esperar a que los servicios estén listos
echo -e "${YELLOW}⏳ Esperando a que los servicios estén listos...${NC}"
sleep 10

# Paso 3: Instalar dependencias de Composer
echo -e "${YELLOW}📦 Instalando dependencias de Composer...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php composer install --no-interaction

# Paso 4: Generar key de aplicación
echo -e "${YELLOW}🔑 Generando application key...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php php artisan key:generate

# Paso 5: Crear directorios de storage si no existen
echo -e "${YELLOW}📁 Configurando directorios de storage...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php mkdir -p storage/framework/{sessions,views,cache}
docker-compose -f docker-compose.dev.yml exec -T php mkdir -p storage/logs
docker-compose -f docker-compose.dev.yml exec -T php mkdir -p bootstrap/cache

# Paso 6: Configurar permisos
echo -e "${YELLOW}🔐 Configurando permisos...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php chown -R www-data:www-data storage bootstrap/cache

# Paso 7: Esperar a que PostgreSQL esté listo
echo -e "${YELLOW}⏳ Esperando a que PostgreSQL esté listo...${NC}"
sleep 5

# Paso 8: Ejecutar migraciones
echo -e "${YELLOW}🗄️  Ejecutando migraciones de base de datos...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php php artisan migrate --force

# Paso 9: Limpiar caché
echo -e "${YELLOW}🧹 Limpiando caché...${NC}"
docker-compose -f docker-compose.dev.yml exec -T php php artisan config:clear
docker-compose -f docker-compose.dev.yml exec -T php php artisan cache:clear
docker-compose -f docker-compose.dev.yml exec -T php php artisan route:clear

echo ""
echo -e "${GREEN}✅ ¡Inicialización completa!${NC}"
echo ""
echo -e "${GREEN}📍 API disponible en: http://localhost:8000/api/v1${NC}"
echo -e "${GREEN}📍 Admin panel: http://localhost:8000/admin${NC}"
echo ""
echo -e "${YELLOW}📝 Próximos pasos:${NC}"
echo "   1. Crear usuario admin:"
echo "      docker-compose -f docker-compose.dev.yml exec php php artisan make:filament-user"
echo ""
echo "   2. Ver logs:"
echo "      docker-compose -f docker-compose.dev.yml logs -f php"
echo ""
echo "   3. Detener servicios:"
echo "      docker-compose -f docker-compose.dev.yml down"
echo ""
echo "   4. Para producción con queues/scheduler:"
echo "      docker-compose up -d"
echo ""
