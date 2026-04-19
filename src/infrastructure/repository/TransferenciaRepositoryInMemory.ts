import { Transferencia } from '../../domain/entity/Transferencia';
import { TransferenciaRepository } from '../../domain/repository/TransferenciaRepository';

/**
 * Implementación In-Memory de TransferenciaRepository
 * Para desarrollo y testing
 */
export class TransferenciaRepositoryInMemory implements TransferenciaRepository {
  private transferencias: Map<string, Transferencia> = new Map();

  async buscarPorId(id: string): Promise<Transferencia | null> {
    return this.transferencias.get(id) || null;
  }

  async buscarPorCuenta(numeroCuenta: string): Promise<Transferencia[]> {
    const numero = numeroCuenta.toUpperCase();
    return Array.from(this.transferencias.values()).filter(
      (t) =>
        t.cuentaOrigen.numero.valor === numero ||
        t.cuentaDestino.numero.valor === numero
    );
  }

  async guardar(transferencia: Transferencia): Promise<Transferencia> {
    this.transferencias.set(transferencia.id, transferencia);
    return transferencia;
  }

  async listarTodos(limite?: number): Promise<Transferencia[]> {
    const todas = Array.from(this.transferencias.values());
    if (limite) {
      return todas.slice(0, limite);
    }
    return todas;
  }
}
