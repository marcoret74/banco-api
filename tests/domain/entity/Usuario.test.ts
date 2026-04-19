import { Usuario } from '../../../src/domain/entity/Usuario';

describe('Entidad: Usuario', () => {
  describe('creación', () => {
    it('debería crear un usuario con nombre y email', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      
      expect(usuario.nombre).toBe('Marco');
      expect(usuario.email).toBe('marco@test.com');
      expect(usuario.id).toBeDefined();
    });

    it('debería generar un ID automático si no se proporciona', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      expect(usuario.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
    });

    it('debería usar el ID proporcionado', () => {
      const idPersonalizado = 'custom-id-123';
      const usuario = new Usuario('Marco', 'marco@test.com', idPersonalizado);
      expect(usuario.id).toBe(idPersonalizado);
    });

    it('debería establecer la fecha de creación', () => {
      const antes = new Date();
      const usuario = new Usuario('Marco', 'marco@test.com');
      const despues = new Date();
      
      expect(usuario.fechaCreacion.getTime()).toBeGreaterThanOrEqual(antes.getTime());
      expect(usuario.fechaCreacion.getTime()).toBeLessThanOrEqual(despues.getTime());
    });
  });

  describe('actualizarNombre', () => {
    it('debería actualizar el nombre del usuario', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      
      usuario.actualizarNombre('Marco Antonio');
      
      expect(usuario.nombre).toBe('Marco Antonio');
    });

    it('debería permitir actualizar el nombre múltiples veces', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      
      usuario.actualizarNombre('Marco Antonio');
      expect(usuario.nombre).toBe('Marco Antonio');
      
      usuario.actualizarNombre('M. Antonio');
      expect(usuario.nombre).toBe('M. Antonio');
    });
  });

  describe('actualizarEmail', () => {
    it('debería actualizar el email del usuario', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      
      usuario.actualizarEmail('marco.antonio@test.com');
      
      expect(usuario.email).toBe('marco.antonio@test.com');
    });

    it('debería permitir actualizar el email múltiples veces', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      
      usuario.actualizarEmail('nuevo@test.com');
      expect(usuario.email).toBe('nuevo@test.com');
      
      usuario.actualizarEmail('otro@test.com');
      expect(usuario.email).toBe('otro@test.com');
    });
  });

  describe('inmutabilidad de ID y fechaCreacion', () => {
    it('debería mantener el ID constante después de la creación', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      const idOriginal = usuario.id;
      
      usuario.actualizarNombre('Marco Antonio');
      usuario.actualizarEmail('nuevo@test.com');
      
      expect(usuario.id).toBe(idOriginal);
    });

    it('debería mantener la fechaCreacion constante después de la creación', () => {
      const usuario = new Usuario('Marco', 'marco@test.com');
      const fechaOriginal = usuario.fechaCreacion;
      
      usuario.actualizarNombre('Marco Antonio');
      usuario.actualizarEmail('nuevo@test.com');
      
      expect(usuario.fechaCreacion).toBe(fechaOriginal);
    });
  });
});
