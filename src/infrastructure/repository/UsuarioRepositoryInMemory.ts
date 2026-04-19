import { Usuario } from '../../domain/entity/Usuario';
import { UsuarioRepository } from '../../domain/repository/UsuarioRepository';

/**
 * Implementación In-Memory de UsuarioRepository
 * Para desarrollo y testing
 */
export class UsuarioRepositoryInMemory implements UsuarioRepository {
  private usuarios: Map<string, Usuario> = new Map();

  async buscarPorId(id: string): Promise<Usuario | null> {
    return this.usuarios.get(id) || null;
  }

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    for (const usuario of this.usuarios.values()) {
      if (usuario.email === email) {
        return usuario;
      }
    }
    return null;
  }

  async guardar(usuario: Usuario): Promise<Usuario> {
    this.usuarios.set(usuario.id, usuario);
    return usuario;
  }

  async eliminar(id: string): Promise<void> {
    this.usuarios.delete(id);
  }

  async listarTodos(): Promise<Usuario[]> {
    return Array.from(this.usuarios.values());
  }
}
