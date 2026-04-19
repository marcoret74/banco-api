/**
 * Value Object: NumeroCuenta
 * Representa el número único de una cuenta bancaria
 */
export class NumeroCuenta {
  private readonly _valor: string;

  constructor(valor: string) {
    // Validar formato: debe ser alfanumérico, 8-20 caracteres
    const limpio = valor.trim();
    if (limpio.length < 8 || limpio.length > 20) {
      throw new Error('El número de cuenta debe tener entre 8 y 20 caracteres');
    }
    if (!/^[a-zA-Z0-9]+$/.test(limpio)) {
      throw new Error('El número de cuenta solo puede contener letras y números');
    }
    this._valor = limpio.toUpperCase();
  }

  get valor(): string {
    return this._valor;
  }

  igualA(otro: NumeroCuenta): boolean {
    return this._valor === otro._valor;
  }

  toString(): string {
    return this._valor;
  }
}
