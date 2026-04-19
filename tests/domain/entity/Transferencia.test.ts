import { Transferencia } from '../../../src/domain/entity/Transferencia';
import { Cuenta } from '../../../src/domain/entity/Cuenta';
import { Usuario } from '../../../src/domain/entity/Usuario';
import { Monto } from '../../../src/domain/value-object/Monto';

describe('Entidad: Transferencia', () => {
  let titular1: Usuario;
  let titular2: Usuario;
  let cuentaOrigen: Cuenta;
  let cuentaDestino: Cuenta;

  beforeEach(() => {
    titular1 = new Usuario('Usuario 1', 'usuario1@test.com');
    titular2 = new Usuario('Usuario 2', 'usuario2@test.com');
    cuentaOrigen = new Cuenta(titular1, 'CTA12345678', 1000);
    cuentaDestino = new Cuenta(titular2, 'CTA87654321', 500);
  });

  describe('creación', () => {
    it('debería crear una transferencia válida', () => {
      const monto = new Monto(200);
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, monto, 'Transferencia de prueba');
      
      expect(transferencia.id).toBeDefined();
      expect(transferencia.cuentaOrigen).toBe(cuentaOrigen);
      expect(transferencia.cuentaDestino).toBe(cuentaDestino);
      expect(transferencia.monto.valor).toBe(200);
      expect(transferencia.estado).toBe('pendiente');
      expect(transferencia.descripcion).toBe('Transferencia de prueba');
    });

    it('debería crear una transferencia sin descripción', () => {
      const monto = new Monto(200);
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, monto);
      
      expect(transferencia.descripcion).toBeUndefined();
    });

    it('debería establecer la fecha automáticamente', () => {
      const antes = new Date();
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      const despues = new Date();
      
      expect(transferencia.fecha.getTime()).toBeGreaterThanOrEqual(antes.getTime());
      expect(transferencia.fecha.getTime()).toBeLessThanOrEqual(despues.getTime());
    });

    it('debería generar un ID único para cada transferencia', () => {
      const transferencia1 = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      const transferencia2 = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(300));
      
      expect(transferencia1.id).not.toBe(transferencia2.id);
    });
  });

  describe('cambios de estado', () => {
    it('debería marcar una transferencia como completada', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      transferencia.completar();
      
      expect(transferencia.estado).toBe('completada');
    });

    it('debería marcar una transferencia como fallida', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      transferencia.fallar();
      
      expect(transferencia.estado).toBe('fallida');
    });

    it('debería marcar una transferencia como cancelada', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      transferencia.cancelar();
      
      expect(transferencia.estado).toBe('cancelada');
    });

    it('debería permitir cambiar de estado múltiples veces', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      transferencia.fallar();
      expect(transferencia.estado).toBe('fallida');
      
      // En un escenario real, esto podría no tener sentido, pero técnicamente es posible
      transferencia.cancelar();
      expect(transferencia.estado).toBe('cancelada');
    });
  });

  describe('esValida', () => {
    it('debería ser válida cuando todas las condiciones se cumplen', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      expect(transferencia.esValida()).toBe(true);
    });

    it('debería ser inválida si las cuentas son la misma', () => {
      const mismaCuenta = new Cuenta(titular1, 'CTA12345678', 1000);
      const transferencia = new Transferencia(mismaCuenta, mismaCuenta, new Monto(200));
      
      expect(transferencia.esValida()).toBe(false);
    });

    it('debería ser inválida si la cuenta origen está inactiva', () => {
      cuentaOrigen.desactivar();
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      expect(transferencia.esValida()).toBe(false);
    });

    it('debería ser inválida si la cuenta destino está inactiva', () => {
      cuentaDestino.desactivar();
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(200));
      
      expect(transferencia.esValida()).toBe(false);
    });

    it('debería ser inválida si no hay saldo suficiente', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(5000));
      
      expect(transferencia.esValida()).toBe(false);
    });

    it('debería ser inválida si el monto es cero', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(0));
      
      expect(transferencia.esValida()).toBe(false);
    });

    it('debería ser válida con saldo exacto', () => {
      const transferencia = new Transferencia(cuentaOrigen, cuentaDestino, new Monto(1000));
      
      expect(transferencia.esValida()).toBe(true);
    });
  });
});
