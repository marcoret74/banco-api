import { Cuenta } from '../../../src/domain/entity/Cuenta';
import { Usuario } from '../../../src/domain/entity/Usuario';
import { Monto } from '../../../src/domain/value-object/Monto';

describe('Entidad: Cuenta', () => {
  let titular: Usuario;

  beforeEach(() => {
    titular = new Usuario('Test User', 'test@test.com');
  });

  describe('creación', () => {
    it('debería crear una cuenta con saldo inicial', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      expect(cuenta.numero.toString()).toBe('CTA12345678');
      expect(cuenta.titular).toBe(titular);
      expect(cuenta.saldo.valor).toBe(1000);
      expect(cuenta.activa).toBe(true);
    });

    it('debería crear una cuenta con saldo cero por defecto', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678');
      expect(cuenta.saldo.valor).toBe(0);
    });

    it('debería generar un número de cuenta automático si no se proporciona', () => {
      const cuenta = new Cuenta(titular, undefined, 500);
      expect(cuenta.numero.toString()).toMatch(/^CTA[A-Z0-9]+$/);
      expect(cuenta.saldo.valor).toBe(500);
    });

    it('debería establecer la fecha de apertura', () => {
      const antes = new Date();
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      const despues = new Date();
      
      expect(cuenta.fechaApertura.getTime()).toBeGreaterThanOrEqual(antes.getTime());
      expect(cuenta.fechaApertura.getTime()).toBeLessThanOrEqual(despues.getTime());
    });
  });

  describe('depositar', () => {
    it('debería depositar un monto correctamente', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      const monto = new Monto(500);
      
      cuenta.depositar(monto);
      
      expect(cuenta.saldo.valor).toBe(1500);
    });

    it('debería lanzar error al depositar en cuenta inactiva', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      cuenta.desactivar();
      const monto = new Monto(500);
      
      expect(() => cuenta.depositar(monto)).toThrow('La cuenta no está activa');
    });

    it('debería mantener inmutabilidad del saldo anterior', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      const saldoAntes = cuenta.saldo;
      const monto = new Monto(500);
      
      cuenta.depositar(monto);
      
      expect(saldoAntes.valor).toBe(1000); // El objeto Monto anterior no cambia
      expect(cuenta.saldo.valor).toBe(1500);
    });
  });

  describe('retirar', () => {
    it('debería retirar un monto correctamente', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      const monto = new Monto(300);
      
      cuenta.retirar(monto);
      
      expect(cuenta.saldo.valor).toBe(700);
    });

    it('debería lanzar error al retirar más del saldo disponible', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 500);
      const monto = new Monto(1000);
      
      expect(() => cuenta.retirar(monto)).toThrow('Saldo insuficiente');
    });

    it('debería permitir retirar todo el saldo', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 500);
      const monto = new Monto(500);
      
      cuenta.retirar(monto);
      
      expect(cuenta.saldo.valor).toBe(0);
    });

    it('debería lanzar error al retirar en cuenta inactiva', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      cuenta.desactivar();
      const monto = new Monto(100);
      
      expect(() => cuenta.retirar(monto)).toThrow('La cuenta no está activa');
    });
  });

  describe('tieneSaldoSuficiente', () => {
    it('debería retornar true cuando hay saldo suficiente', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      const monto = new Monto(500);
      
      expect(cuenta.tieneSaldoSuficiente(monto)).toBe(true);
    });

    it('debería retornar true cuando el saldo es exactamente igual', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 500);
      const monto = new Monto(500);
      
      expect(cuenta.tieneSaldoSuficiente(monto)).toBe(true);
    });

    it('debería retornar false cuando no hay saldo suficiente', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 300);
      const monto = new Monto(500);
      
      expect(cuenta.tieneSaldoSuficiente(monto)).toBe(false);
    });

    it('debería retornar true para monto cero', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 0);
      const monto = new Monto(0);
      
      expect(cuenta.tieneSaldoSuficiente(monto)).toBe(true);
    });
  });

  describe('activar/desactivar', () => {
    it('debería desactivar una cuenta activa', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      
      cuenta.desactivar();
      
      expect(cuenta.activa).toBe(false);
    });

    it('debería activar una cuenta inactiva', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      cuenta.desactivar();
      
      cuenta.activar();
      
      expect(cuenta.activa).toBe(true);
    });

    it('debería permitir múltiples cambios de estado', () => {
      const cuenta = new Cuenta(titular, 'CTA12345678', 1000);
      
      cuenta.desactivar();
      expect(cuenta.activa).toBe(false);
      
      cuenta.activar();
      expect(cuenta.activa).toBe(true);
      
      cuenta.desactivar();
      expect(cuenta.activa).toBe(false);
    });
  });
});
