import { Transferencia } from '../entity/Transferencia';
import { Monto } from '../value-object/Monto';
import { CuentaRepository } from '../repository/CuentaRepository';
import { TransferenciaRepository } from '../repository/TransferenciaRepository';

/**
 * Servicio de Dominio: TransferenciaService
 * Contiene la lógica de negocio para realizar transferencias
 */
export class TransferenciaService {
  private readonly cuentaRepository: CuentaRepository;
  private readonly transferenciaRepository: TransferenciaRepository;

  constructor(
    cuentaRepository: CuentaRepository,
    transferenciaRepository: TransferenciaRepository
  ) {
    this.cuentaRepository = cuentaRepository;
    this.transferenciaRepository = transferenciaRepository;
  }

  /**
   * Realizar una transferencia entre dos cuentas
   */
  async transferir(
    numeroCuentaOrigen: string,
    numeroCuentaDestino: string,
    monto: number,
    descripcion?: string
  ): Promise<Transferencia> {
    // Buscar las cuentas
    const cuentaOrigen = await this.cuentaRepository.buscarPorNumero(numeroCuentaOrigen);
    if (!cuentaOrigen) {
      throw new Error(`Cuenta origen no encontrada: ${numeroCuentaOrigen}`);
    }

    const cuentaDestino = await this.cuentaRepository.buscarPorNumero(numeroCuentaDestino);
    if (!cuentaDestino) {
      throw new Error(`Cuenta destino no encontrada: ${numeroCuentaDestino}`);
    }

    // Crear la transferencia
    const transferencia = new Transferencia(
      cuentaOrigen,
      cuentaDestino,
      new Monto(monto),
      descripcion
    );

    // Validar la transferencia
    if (!transferencia.esValida()) {
      transferencia.fallar();
      await this.transferenciaRepository.guardar(transferencia);
      throw new Error('Transferencia inválida: verifique saldo y estado de las cuentas');
    }

    // Ejecutar la transferencia
    try {
      // Retirar de la cuenta origen
      cuentaOrigen.retirar(new Monto(monto));
      await this.cuentaRepository.guardar(cuentaOrigen);

      // Depositar en la cuenta destino
      cuentaDestino.depositar(new Monto(monto));
      await this.cuentaRepository.guardar(cuentaDestino);

      // Marcar como completada
      transferencia.completar();
      await this.transferenciaRepository.guardar(transferencia);

      return transferencia;
    } catch (error) {
      // Revertir en caso de error
      transferencia.fallar();
      await this.transferenciaRepository.guardar(transferencia);
      throw error;
    }
  }

  /**
   * Obtener el historial de transferencias de una cuenta
   */
  async obtenerHistorial(numeroCuenta: string): Promise<Transferencia[]> {
    return this.transferenciaRepository.buscarPorCuenta(numeroCuenta);
  }

  /**
   * Obtener una transferencia por ID
   */
  async obtenerTransferencia(id: string): Promise<Transferencia | null> {
    return this.transferenciaRepository.buscarPorId(id);
  }
}
