import { Monto } from '../../../src/domain/value-object/Monto';

describe('Value Object: Monto', () => {
  describe('creación', () => {
    it('debería crear un monto válido con número positivo', () => {
      const monto = new Monto(100);
      expect(monto.valor).toBe(100);
    });

    it('debería crear un monto con cero', () => {
      const monto = new Monto(0);
      expect(monto.valor).toBe(0);
    });

    it('debería redondear a 2 decimales', () => {
      const monto = new Monto(100.126);
      expect(monto.valor).toBe(100.13);
    });

    it('debería lanzar error con número negativo', () => {
      expect(() => new Monto(-50)).toThrow('El monto no puede ser negativo');
    });

    it('debería lanzar error con NaN', () => {
      expect(() => new Monto(NaN)).toThrow('El monto debe ser un número válido');
    });

    it('debería lanzar error con Infinity', () => {
      expect(() => new Monto(Infinity)).toThrow('El monto debe ser un número válido');
    });
  });

  describe('operaciones', () => {
    it('debería sumar dos montos correctamente', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(50);
      const resultado = monto1.sumar(monto2);
      expect(resultado.valor).toBe(150);
    });

    it('debería restar dos montos correctamente', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(30);
      const resultado = monto1.restar(monto2);
      expect(resultado.valor).toBe(70);
    });

    it('debería mantener inmutabilidad al sumar', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(50);
      const resultado = monto1.sumar(monto2);
      expect(monto1.valor).toBe(100); // Original no cambia
      expect(resultado.valor).toBe(150);
    });
  });

  describe('comparaciones', () => {
    it('debería verificar si un monto es mayor que otro', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(50);
      expect(monto1.mayorQue(monto2)).toBe(true);
      expect(monto2.mayorQue(monto1)).toBe(false);
    });

    it('debería verificar si dos montos son iguales', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(100);
      const monto3 = new Monto(50);
      expect(monto1.igualA(monto2)).toBe(true);
      expect(monto1.igualA(monto3)).toBe(false);
    });

    it('debería considerar iguales montos con diferente representación decimal', () => {
      const monto1 = new Monto(100);
      const monto2 = new Monto(100.00);
      expect(monto1.igualA(monto2)).toBe(true);
    });
  });

  describe('toString', () => {
    it('debería formatear el monto con 2 decimales', () => {
      const monto = new Monto(100);
      expect(monto.toString()).toBe('100.00');
    });

    it('debería formatear decimales correctamente', () => {
      const monto = new Monto(99.9);
      expect(monto.toString()).toBe('99.90');
    });
  });
});
