import { NumeroCuenta } from '../../../src/domain/value-object/NumeroCuenta';

describe('Value Object: NumeroCuenta', () => {
  describe('creación', () => {
    it('debería crear un número de cuenta válido', () => {
      const numero = new NumeroCuenta('CTA12345678');
      expect(numero.valor).toBe('CTA12345678');
    });

    it('debería convertir a mayúsculas automáticamente', () => {
      const numero = new NumeroCuenta('cta12345678');
      expect(numero.valor).toBe('CTA12345678');
    });

    it('debería trimear espacios en blanco', () => {
      const numero = new NumeroCuenta('  CTA12345678  ');
      expect(numero.valor).toBe('CTA12345678');
    });

    it('debería lanzar error con menos de 8 caracteres', () => {
      expect(() => new NumeroCuenta('CTA123')).toThrow(
        'El número de cuenta debe tener entre 8 y 20 caracteres'
      );
    });

    it('debería lanzar error con más de 20 caracteres', () => {
      expect(() => new NumeroCuenta('CTA123456789012345678901')).toThrow(
        'El número de cuenta debe tener entre 8 y 20 caracteres'
      );
    });

    it('debería lanzar error con caracteres especiales', () => {
      expect(() => new NumeroCuenta('CTA-12345678')).toThrow(
        'El número de cuenta solo puede contener letras y números'
      );
    });

    it('debería lanzar error con espacios internos', () => {
      expect(() => new NumeroCuenta('CTA 12345678')).toThrow(
        'El número de cuenta solo puede contener letras y números'
      );
    });
  });

  describe('comparación', () => {
    it('debería verificar si dos números de cuenta son iguales', () => {
      const numero1 = new NumeroCuenta('CTA12345678');
      const numero2 = new NumeroCuenta('CTA12345678');
      const numero3 = new NumeroCuenta('CTA87654321');
      
      expect(numero1.igualA(numero2)).toBe(true);
      expect(numero1.igualA(numero3)).toBe(false);
    });

    it('debería considerar iguales aunque tengan diferente caso', () => {
      const numero1 = new NumeroCuenta('CTA12345678');
      const numero2 = new NumeroCuenta('cta12345678');
      expect(numero1.igualA(numero2)).toBe(true);
    });
  });

  describe('toString', () => {
    it('debería retornar el valor del número de cuenta', () => {
      const numero = new NumeroCuenta('CTA12345678');
      expect(numero.toString()).toBe('CTA12345678');
    });
  });
});
