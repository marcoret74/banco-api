import express, { Request, Response } from 'express';
import { CuentaService } from '../../domain/service/CuentaService';

/**
 * Router: Usuarios
 * Endpoints para gestión de usuarios
 */
export function createUsuariosRouter(cuentaService: CuentaService): express.Router {
  const router = express.Router();

  // POST /api/usuarios - Crear usuario
  router.post('/', async (req: Request, res: Response) => {
    try {
      const { nombre, email } = req.body;

      if (!nombre || !email) {
        res.status(400).json({ error: 'Nombre y email son requeridos' });
        return;
      }

      const usuario = await cuentaService.crearUsuario(nombre, email);

      res.status(201).json({
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        fechaCreacion: usuario.fechaCreacion,
      });
    } catch (error: any) {
      if (error.message.includes('Ya existe')) {
        res.status(409).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  });

  // GET /api/usuarios/:id - Obtener usuario
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const usuario = await cuentaService.obtenerUsuario(req.params.id);

      if (!usuario) {
        res.status(404).json({ error: 'Usuario no encontrado' });
        return;
      }

      res.json({
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        fechaCreacion: usuario.fechaCreacion,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
}
