import { Cuenta } from '../entity/Cuenta';

/**
 * Repository: CuentaRepository
 * Interfaz para el acceso a datos de Cuentas
 */
export interface CuentaRepository {
  /**
   * Buscar una cuenta por número
   */
  buscarPorNumero(numero: string): Promise<Cuenta | null>;

  /**
   * Buscar cuentas por titular (usuario ID)
   */
  buscarPorTitular(usuarioId: string): Promise<Cuenta[]>;

  /**
   * Guardar una cuenta (crear o actualizar)
   */
  guardar(cuenta: Cuenta): Promise<Cuenta>;

  /**
   * Eliminar una cuenta
   */
  eliminar(numero: string): Promise<void>;

  /**
   * Listar todas las cuentas
   */
  listarTodos(): Promise<Cuenta[]>;
}
