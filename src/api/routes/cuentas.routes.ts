import express, { Request, Response } from 'express';
import { CuentaService } from '../../domain/service/CuentaService';

/**
 * Router: Cuentas
 * Endpoints para gestión de cuentas
 */
export function createCuentasRouter(cuentaService: CuentaService): express.Router {
  const router = express.Router();

  // POST /api/cuentas - Crear cuenta
  router.post('/', async (req: Request, res: Response) => {
    try {
      const { usuarioId, saldoInicial } = req.body;

      if (!usuarioId) {
        res.status(400).json({ error: 'usuarioId es requerido' });
        return;
      }

      const cuenta = await cuentaService.crearCuenta(usuarioId, saldoInicial || 0);

      res.status(201).json({
        numero: cuenta.numero.valor,
        titular: {
          id: cuenta.titular.id,
          nombre: cuenta.titular.nombre,
        },
        saldo: cuenta.saldo.valor,
        activa: cuenta.activa,
        fechaApertura: cuenta.fechaApertura,
      });
    } catch (error: any) {
      if (error.message.includes('no encontrado')) {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  });

  // GET /api/cuentas - Listar todas
  router.get('/', async (_req: Request, res: Response) => {
    try {
      const cuentas = await cuentaService.listarTodasLasCuentas();

      res.json(
        cuentas.map((cuenta) => ({
          numero: cuenta.numero.valor,
          titular: {
            id: cuenta.titular.id,
            nombre: cuenta.titular.nombre,
          },
          saldo: cuenta.saldo.valor,
          activa: cuenta.activa,
        }))
      );
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/cuentas/:numero - Obtener cuenta
  router.get('/:numero', async (req: Request, res: Response) => {
    try {
      const cuenta = await cuentaService.obtenerCuenta(req.params.numero);

      if (!cuenta) {
        res.status(404).json({ error: 'Cuenta no encontrada' });
        return;
      }

      res.json({
        numero: cuenta.numero.valor,
        titular: {
          id: cuenta.titular.id,
          nombre: cuenta.titular.nombre,
        },
        saldo: cuenta.saldo.valor,
        activa: cuenta.activa,
        fechaApertura: cuenta.fechaApertura,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // POST /api/cuentas/:numero/depositar - Depositar
  router.post('/:numero/depositar', async (req: Request, res: Response) => {
    try {
      const { monto } = req.body;

      if (!monto || monto <= 0) {
        res.status(400).json({ error: 'Monto debe ser mayor a 0' });
        return;
      }

      const cuenta = await cuentaService.depositar(req.params.numero, monto);

      res.json({
        numero: cuenta.numero.valor,
        saldo: cuenta.saldo.valor,
        mensaje: `Depósito de ${monto} realizado con éxito`,
      });
    } catch (error: any) {
      if (error.message.includes('no encontrada')) {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  });

  return router;
}
