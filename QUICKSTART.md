# 🚀 Quick Start - Banco API

## Abrir en VS Code

```bash
code /home/marco/dev/banco-api
```

## Extensiones Recomendadas

VS Code te sugerirá instalar estas extensiones automáticamente:
- ✅ ESLint - Linting de código
- ✅ Prettier - Formateo automático
- ✅ Docker - Gestión de contenedores
- ✅ Remote Containers - Desarrollo en contenedores

## Configuracion en VS Code

### 1. Debug (F5)
Presiona `F5` para iniciar el debugger con TypeScript

Opciones disponibles:
- **Debug API (TypeScript)** - Corre con `npm run dev` y hot-reload
- **Debug API (JavaScript)** - Corre la versión compilada
- **Attach to Docker** - Depura dentro del contenedor

### 2. Tareas (Ctrl+Shift+P → Tasks)
- `npm: dev` - Iniciar en modo desarrollo
- `npm: build` - Compilar TypeScript
- `Docker: Build` - Construir imagen Docker
- `Docker: Compose Up` - Levantar todos los servicios

### 3. Atajos útiles
```
Ctrl+Shift+P  → Command Palette
F5            → Iniciar debug
Ctrl+Shift+B  → Run build task
Ctrl+`        → Abrir terminal
```

## Desarrollo Rápido

### Opción 1: Terminal integrada
```bash
# En VS Code, abre terminal (Ctrl+`)
npm install
npm run dev
```

### Opción 2: Docker Compose
```bash
# Desde la terminal de VS Code
docker-compose up -d
```

## Probar la API

Abre en tu navegador:
- http://localhost:3000 - Root endpoint
- http://localhost:3000/health - Health check

O usa la [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension y crea un archivo `test.http`:

```http
### Crear usuario
POST http://localhost:3000/api/usuarios
Content-Type: application/json

{
  "nombre": "Marco",
  "email": "marco@banco.com"
}

### Listar cuentas
GET http://localhost:3000/api/cuentas
```

## Estructura del Proyecto en VS Code

```
banco-api/
├── src/              ← ¡Aquí trabajas!
│   ├── domain/       ← Lógica de negocio (DDD)
│   ├── infrastructure/ ← Implementaciones
│   └── api/          ← Endpoints REST
├── dist/             ← Generado (compilado, no editar)
├── node_modules/     ← Dependencias (ignorar)
├── Dockerfile        ← Configuración Docker
└── docker-compose.yml ← Servicios completos
```

## Tips de VS Code

1. **Ir a definición**: F12 en cualquier símbolo
2. **Renombrar símbolo**: F2 en cualquier variable
3. **Buscar en archivos**: Ctrl+Shift+F
4. **Multi-cursor**: Alt+Click en múltiples líneas
5. **Formato**: Ctrl+Shift+P → Format Document

## Debugging Paso a Paso

1. Abre `src/index.ts`
2. Pon un breakpoint (click al lado del número de línea)
3. Presiona F5
4. Haz una petición a la API
5. ¡El código se pausa en tu breakpoint!

## ¡Listo! 🎉

Ya tienes todo configurado para desarrollar cómodamente en VS Code.
