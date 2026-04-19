# 🏦 Banco API

API de transferencias bancarias construida con **Node.js + TypeScript + DDD-lite + Docker**

## 🚀 Características

- **DDD-lite**: Entidades (Usuario, Cuenta, Transferencia), Value Objects (Monto, NumeroCuenta), Repositorios y Servicios de Dominio
- **TypeScript**: Tipado fuerte para mayor seguridad
- **Docker + Alpine**: Imagen optimizada de ~100 MB
- **PostgreSQL + Redis**: Base de datos y cache (listos para producción)
- **Express**: API REST rápida y sencilla

## 📦 Estructura del Proyecto

```
src/
├── domain/
│   ├── entity/           # Entidades: Usuario, Cuenta, Transferencia
│   ├── value-object/     # Value Objects: Monto, NumeroCuenta
│   ├── repository/       # Interfaces de repositorios
│   └── service/          # Servicios de dominio
├── infrastructure/
│   └── repository/       # Implementaciones (in-memory, PostgreSQL)
└── api/
    └── routes/           # Endpoints REST
```

## 🔧 Desarrollo Local

### Opción 1: Sin Docker (rápido para desarrollar)

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo (auto-reload)
npm run dev

# La API corre en http://localhost:3000
```

### Opción 2: Con Docker (como en producción)

```bash
# Construir y levantar todos los servicios
docker-compose up --build

# La API corre en http://localhost:3000
# PostgreSQL en localhost:5432
# Redis en localhost:6379
```

## 📡 Endpoints

### Usuarios
```bash
# Crear usuario
POST /api/usuarios
{
  "nombre": "Marco",
  "email": "marco@ejemplo.com"
}

# Obtener usuario
GET /api/usuarios/:id
```

### Cuentas
```bash
# Crear cuenta
POST /api/cuentas
{
  "usuarioId": "uuid-del-usuario",
  "saldoInicial": 100
}

# Listar cuentas
GET /api/cuentas

# Obtener cuenta
GET /api/cuentas/:numero

# Depositar
POST /api/cuentas/:numero/depositar
{
  "monto": 500
}
```

### Transferencias
```bash
# Transferir dinero
POST /api/transferencias
{
  "cuentaOrigen": "CTA12345678",
  "cuentaDestino": "CTA87654321",
  "monto": 100,
  "descripcion": "Pago de almuerzo"
}

# Obtener transferencia
GET /api/transferencias/:id

# Historial de una cuenta
GET /api/transferencias/cuenta/:numero
```

## 🧪 Ejemplo de Uso

```bash
# 1. Crear usuario
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Marco","email":"marco@ejemplo.com"}'

# 2. Crear cuenta con saldo inicial
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{"usuarioId":"UUID","saldoInicial":1000}'

# 3. Depositar dinero
curl -X POST http://localhost:3000/api/cuentas/CTA12345678/depositar \
  -H "Content-Type: application/json" \
  -d '{"monto":500}'

# 4. Transferir a otra cuenta
curl -X POST http://localhost:3000/api/transferencias \
  -H "Content-Type: application/json" \
  -d '{"cuentaOrigen":"CTA12345678","cuentaDestino":"CTA87654321","monto":200}'

# 5. Ver historial
curl http://localhost:3000/api/transferencias/cuenta/CTA12345678
```

## 🐳 Docker

### Construir imagen
```bash
docker build -t banco-api .
```

### Correr contenedor
```bash
docker run -d -p 3000:3000 --name banco-api banco-api
```

### Docker Compose
```bash
# Levantar todo
docker-compose up -d

# Ver logs
docker-compose logs -f api

# Parar todo
docker-compose down

# Parar y borrar volúmenes
docker-compose down -v
```

## 🛠️ Comandos

```bash
# Desarrollo
npm run dev      # Iniciar con auto-reload
npm run build    # Compilar TypeScript
npm run start    # Iniciar producción
npm run lint     # Linter
npm run test     # Tests
```

## 📊 Tamaño de Imágenes

| Imagen | Tamaño |
|--------|--------|
| `node:20-alpine` (base) | ~170 MB |
| `banco-api` (final) | ~250 MB |
| `postgres:15-alpine` | ~50 MB |
| `redis:7-alpine` | ~35 MB |

## 🔐 Seguridad

- ✅ Usuario no-root en el contenedor
- ✅ Health checks configurados
- ✅ Volúmenes persistentes para datos
- ✅ Redes aisladas para servicios

## 📝 Dominio (DDD)

### Entidades
- **Usuario**: Cliente del banco con nombre y email
- **Cuenta**: Cuenta bancaria con saldo y titular
- **Transferencia**: Movimiento entre dos cuentas

### Value Objects
- **Monto**: Cantidad monetaria (siempre positiva, 2 decimales)
- **NumeroCuenta**: Identificador único de cuenta (8-20 caracteres alfanuméricos)

### Reglas de Negocio
1. No se puede transferir a la misma cuenta
2. Ambas cuentas deben estar activas
3. Debe haber saldo suficiente
4. El monto debe ser mayor a 0
5. Las transferencias son atómicas (o se completan o fallan)

## 🚀 Próximamente (para producción)

- [ ] Implementar repositorios con PostgreSQL real
- [ ] Agregar autenticación JWT
- [ ] Rate limiting con Redis
- [ ] Logs estructurados
- [ ] Métricas con Prometheus
- [ ] Deploy a Kubernetes

## 📄 Licencia

MIT

---

Hecho con ❤️ para aprender Docker + DDD + Node.js
