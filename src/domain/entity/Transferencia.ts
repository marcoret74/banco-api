import { v4 as uuidv4 } from 'uuid';
import { Monto } from '../value-object/Monto';
import { Cuenta } from './Cuenta';

/**
 * Entidad: Transferencia
 * Representa una transferencia entre dos cuentas
 */
export class Transferencia {
  private readonly _id: string;
  private readonly _cuentaOrigen: Cuenta;
  private readonly _cuentaDestino: Cuenta;
  private readonly _monto: Monto;
  private readonly _fecha: Date;
  private _estado: 'pendiente' | 'completada' | 'fallida' | 'cancelada';
  private _descripcion?: string;

  constructor(
    cuentaOrigen: Cuenta,
    cuentaDestino: Cuenta,
    monto: Monto,
    descripcion?: string
  ) {
    this._id = uuidv4();
    this._cuentaOrigen = cuentaOrigen;
    this._cuentaDestino = cuentaDestino;
    this._monto = monto;
    this._fecha = new Date();
    this._estado = 'pendiente';
    this._descripcion = descripcion;
  }

  get id(): string {
    return this._id;
  }

  get cuentaOrigen(): Cuenta {
    return this._cuentaOrigen;
  }

  get cuentaDestino(): Cuenta {
    return this._cuentaDestino;
  }

  get monto(): Monto {
    return this._monto;
  }

  get fecha(): Date {
    return this._fecha;
  }

  get estado(): 'pendiente' | 'completada' | 'fallida' | 'cancelada' {
    return this._estado;
  }

  get descripcion(): string | undefined {
    return this._descripcion;
  }

  /**
   * Marcar transferencia como completada
   */
  completar(): void {
    this._estado = 'completada';
  }

  /**
   * Marcar transferencia como fallida
   */
  fallar(): void {
    this._estado = 'fallida';
  }

  /**
   * Marcar transferencia como cancelada
   */
  cancelar(): void {
    this._estado = 'cancelada';
  }

  /**
   * Verificar si la transferencia es válida
   */
  esValida(): boolean {
    // No se puede transferir a la misma cuenta
    if (this._cuentaOrigen.numero.igualA(this._cuentaDestino.numero)) {
      return false;
    }
    // Ambas cuentas deben estar activas
    if (!this._cuentaOrigen.activa || !this._cuentaDestino.activa) {
      return false;
    }
    // Debe haber saldo suficiente
    if (!this._cuentaOrigen.tieneSaldoSuficiente(this._monto)) {
      return false;
    }
    // El monto debe ser mayor a 0
    if (this._monto.valor <= 0) {
      return false;
    }
    return true;
  }
}
