#!/bin/bash

# Script para probar el flujo completo de pagos
# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

API_URL="http://localhost:8000/api/v1"

echo -e "${YELLOW}🧪 Probando Flujo Completo de Pagos${NC}\n"

# Paso 1: Login
echo -e "${YELLOW}1️⃣  Login de usuario...${NC}"
LOGIN_RESPONSE=$(curl -s -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@example.com","password":"password"}')

TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.token')

if [ "$TOKEN" = "null" ] || [ -z "$TOKEN" ]; then
    echo -e "${RED}❌ Error en login${NC}"
    echo $LOGIN_RESPONSE | jq '.'
    exit 1
fi

echo -e "${GREEN}✅ Login exitoso${NC}"
echo "Token: ${TOKEN:0:20}..."
echo ""

# Paso 2: Crear Orden
echo -e "${YELLOW}2️⃣  Creando orden...${NC}"
ORDER_RESPONSE=$(curl -s -X POST $API_URL/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test Customer",
    "customer_email": "customer@example.com",
    "customer_phone": "+41 123 456 789",
    "items": [{
      "tour_id": 1,
      "tour_date": "2025-12-15",
      "participants": 2,
      "participant_details": [
        {"name": "John Doe", "age": 30},
        {"name": "Jane Doe", "age": 28}
      ],
      "special_requests": "Vegetarian meal preferred"
    }],
    "notes": "This is a test order"
  }')

ORDER_ID=$(echo $ORDER_RESPONSE | jq -r '.data.id')
ORDER_NUMBER=$(echo $ORDER_RESPONSE | jq -r '.data.order_number')
ORDER_TOTAL=$(echo $ORDER_RESPONSE | jq -r '.data.total')

if [ "$ORDER_ID" = "null" ] || [ -z "$ORDER_ID" ]; then
    echo -e "${RED}❌ Error al crear orden${NC}"
    echo $ORDER_RESPONSE | jq '.'
    exit 1
fi

echo -e "${GREEN}✅ Orden creada${NC}"
echo "Order ID: $ORDER_ID"
echo "Order Number: $ORDER_NUMBER"
echo "Total: CHF $ORDER_TOTAL"
echo ""

# Paso 3: Crear Payment Intent
echo -e "${YELLOW}3️⃣  Creando Payment Intent...${NC}"
PAYMENT_RESPONSE=$(curl -s -X POST $API_URL/payments/create-intent \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"order_id\": $ORDER_ID}")

CLIENT_SECRET=$(echo $PAYMENT_RESPONSE | jq -r '.client_secret')
PAYMENT_INTENT_ID=$(echo $PAYMENT_RESPONSE | jq -r '.payment_intent_id')
PUBLISHABLE_KEY=$(echo $PAYMENT_RESPONSE | jq -r '.publishable_key')

if [ "$CLIENT_SECRET" = "null" ] || [ -z "$CLIENT_SECRET" ]; then
    echo -e "${RED}❌ Error al crear Payment Intent${NC}"
    echo $PAYMENT_RESPONSE | jq '.'
    exit 1
fi

echo -e "${GREEN}✅ Payment Intent creado${NC}"
echo "Payment Intent ID: $PAYMENT_INTENT_ID"
echo "Client Secret: ${CLIENT_SECRET:0:30}..."
echo ""

# Paso 4: Verificar estado de la orden
echo -e "${YELLOW}4️⃣  Verificando orden...${NC}"
ORDER_CHECK=$(curl -s $API_URL/orders/$ORDER_NUMBER \
  -H "Authorization: Bearer $TOKEN")

echo $ORDER_CHECK | jq '{
  order_number: .data.order_number,
  status: .data.status,
  payment_status: .data.payment_status,
  total: .data.total,
  items_count: (.data.items | length)
}'

echo ""
echo -e "${GREEN}✅ Flujo de pago completado hasta Payment Intent${NC}"
echo ""
echo -e "${YELLOW}📝 Próximos pasos:${NC}"
echo "1. Usa el Client Secret en tu frontend para completar el pago con Stripe Elements"
echo "2. El webhook de Stripe actualizará automáticamente el estado del pago"
echo ""
echo -e "${YELLOW}🔑 Datos para el frontend:${NC}"
echo "Client Secret: $CLIENT_SECRET"
echo "Publishable Key: $PUBLISHABLE_KEY"
echo ""
echo -e "${YELLOW}💳 Para probar con tarjeta de prueba de Stripe:${NC}"
echo "Tarjeta: 4242 4242 4242 4242"
echo "Fecha: Cualquier fecha futura"
echo "CVC: Cualquier 3 dígitos"
echo "ZIP: Cualquier código postal"
