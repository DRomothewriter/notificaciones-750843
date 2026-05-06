# notificaciones-750843

Módulo **3 de 3** del Examen 2. Recibe peticiones de notificación por HTTP
y publica el correo al topic SNS configurado, igual que en el examen 1
pero como un servicio independiente.

> Forma parte de la solución del Examen 2 (Diego Romo Mendoza, exp. 750843).

## Endpoints

| Método | Ruta            | Descripción                                  |
|--------|-----------------|----------------------------------------------|
| GET    | `/ping`         | healthcheck                                  |
| POST   | `/notify/sale`  | suscribe el correo del cliente al topic SNS y publica la notificación de venta |

### POST /notify/sale

Body esperado (JSON):
```json
{
  "email":           "cliente@example.com",
  "folio":           "F-1730000000000",
  "nombreComercial": "Demo S.A.",
  "downloadUrl":     "http://.../sales/download/<saleId>"
}
```

Respuesta `202 Accepted` con `{ message, folio, email }`. Internamente el
servicio:

1. Llama `SubscribeCommand` al topic SNS (idempotente — si el correo ya
   estaba suscrito, SNS lo ignora).
2. Llama `PublishCommand` con el subject y el body del mensaje.

## Variables de entorno

Ver `.env.example`. Lo importante:
- `SNS_TOPIC_ARN` — ARN del topic donde publicar.

## Cómo correrlo

### Local
```bash
cp .env.example .env
npm install
npm run build
npm start            # http://localhost:8083/ping
```

### Docker
```bash
docker build -t notificaciones-750843 .
docker run --rm -p 8083:8083 --env-file .env notificaciones-750843
```

## CI/CD

Pipeline en `.github/workflows/notificaciones.yml`. Mismas 3 etapas
(`build` → `docker` → `deploy`).
