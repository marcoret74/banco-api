import { Usuario } from '../entity/Usuario';

/**
 * Repository: UsuarioRepository
 * Interfaz para el acceso a datos de Usuarios
 */
export interface UsuarioRepository {
  /**
   * Buscar un usuario por ID
   */
  buscarPorId(id: string): Promise<Usuario | null>;

  /**
   * Buscar un usuario por email
   */
  buscarPorEmail(email: string): Promise<Usuario | null>;

  /**
   * Guardar un usuario (crear o actualizar)
   */
  guardar(usuario: Usuario): Promise<Usuario>;

  /**
   * Eliminar un usuario
   */
  eliminar(id: string): Promise<void>;

  /**
   * Listar todos los usuarios
   */
  listarTodos(): Promise<Usuario[]>;
}
