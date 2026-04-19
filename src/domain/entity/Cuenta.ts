import { Monto } from '../value-object/Monto';
import { NumeroCuenta } from '../value-object/NumeroCuenta';
import { Usuario } from './Usuario';

/**
 * Entidad: Cuenta
 * Representa una cuenta bancaria con su saldo
 */
export class Cuenta {
  private readonly _numero: NumeroCuenta;
  private readonly _titular: Usuario;
  private _saldo: Monto;
  private _activa: boolean;
  private readonly _fechaApertura: Date;

  constructor(titular: Usuario, numero?: string, saldoInicial?: number) {
    this._numero = new NumeroCuenta(numero || this.generarNumeroCuenta());
    this._titular = titular;
    this._saldo = new Monto(saldoInicial || 0);
    this._activa = true;
    this._fechaApertura = new Date();
  }

  private generarNumeroCuenta(): string {
    return 'CTA' + Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  get numero(): NumeroCuenta {
    return this._numero;
  }

  get titular(): Usuario {
    return this._titular;
  }

  get saldo(): Monto {
    return this._saldo;
  }

  get activa(): boolean {
    return this._activa;
  }

  get fechaApertura(): Date {
    return this._fechaApertura;
  }

  /**
   * Depositar dinero en la cuenta
   */
  depositar(monto: Monto): void {
    if (!this._activa) {
      throw new Error('La cuenta no está activa');
    }
    this._saldo = this._saldo.sumar(monto);
  }

  /**
   * Retirar dinero de la cuenta
   */
  retirar(monto: Monto): void {
    if (!this._activa) {
      throw new Error('La cuenta no está activa');
    }
    if (monto.mayorQue(this._saldo)) {
      throw new Error('Saldo insuficiente');
    }
    this._saldo = this._saldo.restar(monto);
  }

  /**
   * Verificar si hay saldo suficiente para un monto
   */
  tieneSaldoSuficiente(monto: Monto): boolean {
    return this._saldo.mayorQue(monto) || this._saldo.igualA(monto);
  }

  /**
   * Desactivar la cuenta
   */
  desactivar(): void {
    this._activa = false;
  }

  /**
   * Activar la cuenta
   */
  activar(): void {
    this._activa = true;
  }
}
