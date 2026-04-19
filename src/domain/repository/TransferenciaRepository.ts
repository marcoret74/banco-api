import { Transferencia } from '../entity/Transferencia';

/**
 * Repository: TransferenciaRepository
 * Interfaz para el acceso a datos de Transferencias
 */
export interface TransferenciaRepository {
  /**
   * Buscar una transferencia por ID
   */
  buscarPorId(id: string): Promise<Transferencia | null>;

  /**
   * Buscar transferencias por cuenta (origen o destino)
   */
  buscarPorCuenta(numeroCuenta: string): Promise<Transferencia[]>;

  /**
   * Guardar una transferencia
   */
  guardar(transferencia: Transferencia): Promise<Transferencia>;

  /**
   * Listar todas las transferencias (con límite opcional)
   */
  listarTodos(limite?: number): Promise<Transferencia[]>;
}
