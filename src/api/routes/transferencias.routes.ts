import express, { Request, Response } from 'express';
import { TransferenciaService } from '../../domain/service/TransferenciaService';

/**
 * Router: Transferencias
 * Endpoints para realizar transferencias
 */
export function createTransferenciasRouter(transferenciaService: TransferenciaService): express.Router {
  const router = express.Router();

  // POST /api/transferencias - Realizar transferencia
  router.post('/', async (req: Request, res: Response) => {
    try {
      const { cuentaOrigen, cuentaDestino, monto, descripcion } = req.body;

      if (!cuentaOrigen || !cuentaDestino || !monto) {
        res.status(400).json({
          error: 'cuentaOrigen, cuentaDestino y monto son requeridos',
        });
        return;
      }

      if (monto <= 0) {
        res.status(400).json({ error: 'El monto debe ser mayor a 0' });
        return;
      }

      const transferencia = await transferenciaService.transferir(
        cuentaOrigen,
        cuentaDestino,
        monto,
        descripcion
      );

      res.status(201).json({
        id: transferencia.id,
        cuentaOrigen: transferencia.cuentaOrigen.numero.valor,
        cuentaDestino: transferencia.cuentaDestino.numero.valor,
        monto: transferencia.monto.valor,
        descripcion: transferencia.descripcion,
        estado: transferencia.estado,
        fecha: transferencia.fecha,
      });
    } catch (error: any) {
      if (error.message.includes('no encontrada') || error.message.includes('inválida')) {
        res.status(400).json({ error: error.message });
      } else if (error.message.includes('Saldo insuficiente')) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  });

  // GET /api/transferencias/:id - Obtener transferencia
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const transferencia = await transferenciaService.obtenerTransferencia(req.params.id);

      if (!transferencia) {
        res.status(404).json({ error: 'Transferencia no encontrada' });
        return;
      }

      res.json({
        id: transferencia.id,
        cuentaOrigen: transferencia.cuentaOrigen.numero.valor,
        cuentaDestino: transferencia.cuentaDestino.numero.valor,
        monto: transferencia.monto.valor,
        descripcion: transferencia.descripcion,
        estado: transferencia.estado,
        fecha: transferencia.fecha,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/transferencias/cuenta/:numero - Historial por cuenta
  router.get('/cuenta/:numero', async (req: Request, res: Response) => {
    try {
      const transferencias = await transferenciaService.obtenerHistorial(req.params.numero);

      res.json(
        transferencias.map((t) => ({
          id: t.id,
          cuentaOrigen: t.cuentaOrigen.numero.valor,
          cuentaDestino: t.cuentaDestino.numero.valor,
          monto: t.monto.valor,
          descripcion: t.descripcion,
          estado: t.estado,
          fecha: t.fecha,
        }))
      );
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
}
