import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Importar servicios
import { CuentaService } from './domain/service/CuentaService';
import { TransferenciaService } from './domain/service/TransferenciaService';

// Importar repositorios in-memory
import { UsuarioRepositoryInMemory } from './infrastructure/repository/UsuarioRepositoryInMemory';
import { CuentaRepositoryInMemory } from './infrastructure/repository/CuentaRepositoryInMemory';
import { TransferenciaRepositoryInMemory } from './infrastructure/repository/TransferenciaRepositoryInMemory';

// Importar rutas
import { createUsuariosRouter } from './api/routes/usuarios.routes';
import { createCuentasRouter } from './api/routes/cuentas.routes';
import { createTransferenciasRouter } from './api/routes/transferencias.routes';

// Cargar variables de entorno
dotenv.config();

// Crear instancia de Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Crear repositorios (in-memory para desarrollo)
const usuarioRepository = new UsuarioRepositoryInMemory();
const cuentaRepository = new CuentaRepositoryInMemory();
const transferenciaRepository = new TransferenciaRepositoryInMemory();

// Crear servicios
const cuentaService = new CuentaService(usuarioRepository, cuentaRepository);
const transferenciaService = new TransferenciaService(cuentaRepository, transferenciaRepository);

// Rutas
app.use('/api/usuarios', createUsuariosRouter(cuentaService));
app.use('/api/cuentas', createCuentasRouter(cuentaService));
app.use('/api/transferencias', createTransferenciasRouter(transferenciaService));

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    name: 'Banco API',
    version: '1.0.0',
    endpoints: {
      usuarios: '/api/usuarios',
      cuentas: '/api/cuentas',
      transferencias: '/api/transferencias',
      health: '/health',
    },
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Error handler global
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(` Banco API corriendo en http://localhost:${PORT}`);
  console.log(`📚 Endpoints disponibles:`);
  console.log(`   - GET  /`);
  console.log(`   - GET  /health`);
  console.log(`   - POST /api/usuarios`);
  console.log(`   - GET  /api/usuarios/:id`);
  console.log(`   - POST /api/cuentas`);
  console.log(`   - GET  /api/cuentas`);
  console.log(`   - GET  /api/cuentas/:numero`);
  console.log(`   - POST /api/cuentas/:numero/depositar`);
  console.log(`   - POST /api/transferencias`);
  console.log(`   - GET  /api/transferencias/:id`);
  console.log(`   - GET  /api/transferencias/cuenta/:numero`);
});
