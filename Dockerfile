# ===========================================
# Dockerfile Multi-Stage para Banco API
# ===========================================
# Usamos Alpine para una imagen mínima (~100 MB final)

# -------------------------------------------
# Stage 1: Build
# -------------------------------------------
FROM node:20-alpine AS builder

# Instalar dependencias de build
RUN apk add --no-cache libc6-compat

# Crear directorio de trabajo
WORKDIR /app

# Copiar solo lo necesario para instalar dependencias
COPY package*.json ./

# Instalar dependencias (incluyendo devDependencies para build)
RUN npm ci

# Copiar código fuente
COPY . .

# Compilar TypeScript a JavaScript
RUN npm run build

# -------------------------------------------
# Stage 2: Production
# -------------------------------------------
FROM node:20-alpine AS production

# Instalar solo dependencias de runtime
RUN apk add --no-cache libc6-compat

# Crear usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Crear directorio de trabajo
WORKDIR /app

# Copiar solo lo necesario desde el stage de build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Cambiar propietario al usuario no-root
RUN chown -R nodejs:nodejs /app

# Cambiar a usuario no-root
USER nodejs

# Exponer puerto
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1))"

# Comando de inicio
CMD ["node", "dist/index.js"]
