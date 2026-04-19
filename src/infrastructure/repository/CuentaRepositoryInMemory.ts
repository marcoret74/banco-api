import { Cuenta } from '../../domain/entity/Cuenta';
import { CuentaRepository } from '../../domain/repository/CuentaRepository';

/**
 * Implementación In-Memory de CuentaRepository
 * Para desarrollo y testing
 */
export class CuentaRepositoryInMemory implements CuentaRepository {
  private cuentas: Map<string, Cuenta> = new Map();

  async buscarPorNumero(numero: string): Promise<Cuenta | null> {
    return this.cuentas.get(numero.toUpperCase()) || null;
  }

  async buscarPorTitular(usuarioId: string): Promise<Cuenta[]> {
    return Array.from(this.cuentas.values()).filter(
      (cuenta) => cuenta.titular.id === usuarioId
    );
  }

  async guardar(cuenta: Cuenta): Promise<Cuenta> {
    this.cuentas.set(cuenta.numero.valor, cuenta);
    return cuenta;
  }

  async eliminar(numero: string): Promise<void> {
    this.cuentas.delete(numero.toUpperCase());
  }

  async listarTodos(): Promise<Cuenta[]> {
    return Array.from(this.cuentas.values());
  }
}
