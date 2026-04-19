/**
 * Value Object: Monto
 * Representa una cantidad monetaria
 */
export class Monto {
  private readonly _valor: number;

  constructor(valor: number) {
    if (valor < 0) {
      throw new Error('El monto no puede ser negativo');
    }
    if (!Number.isFinite(valor)) {
      throw new Error('El monto debe ser un número válido');
    }
    // Redondear a 2 decimales
    this._valor = Math.round(valor * 100) / 100;
  }

  get valor(): number {
    return this._valor;
  }

  sumar(otro: Monto): Monto {
    return new Monto(this._valor + otro._valor);
  }

  restar(otro: Monto): Monto {
    return new Monto(this._valor - otro._valor);
  }

  mayorQue(otro: Monto): boolean {
    return this._valor > otro._valor;
  }

  igualA(otro: Monto): boolean {
    return this._valor === otro._valor;
  }

  toString(): string {
    return this._valor.toFixed(2);
  }
}
