import { Usuario } from '../entity/Usuario';
import { Cuenta } from '../entity/Cuenta';
import { UsuarioRepository } from '../repository/UsuarioRepository';
import { CuentaRepository } from '../repository/CuentaRepository';

/**
 * Servicio de Dominio: CuentaService
 * Contiene la lógica de negocio para gestionar cuentas
 */
export class CuentaService {
  private readonly usuarioRepository: UsuarioRepository;
  private readonly cuentaRepository: CuentaRepository;

  constructor(
    usuarioRepository: UsuarioRepository,
    cuentaRepository: CuentaRepository
  ) {
    this.usuarioRepository = usuarioRepository;
    this.cuentaRepository = cuentaRepository;
  }

  /**
   * Crear un nuevo usuario
   */
  async crearUsuario(nombre: string, email: string): Promise<Usuario> {
    // Verificar si el email ya existe
    const existente = await this.usuarioRepository.buscarPorEmail(email);
    if (existente) {
      throw new Error(`Ya existe un usuario con el email: ${email}`);
    }

    const usuario = new Usuario(nombre, email);
    return this.usuarioRepository.guardar(usuario);
  }

  /**
   * Crear una nueva cuenta para un usuario
   */
  async crearCuenta(usuarioId: string, saldoInicial?: number): Promise<Cuenta> {
    const usuario = await this.usuarioRepository.buscarPorId(usuarioId);
    if (!usuario) {
      throw new Error(`Usuario no encontrado: ${usuarioId}`);
    }

    const cuenta = new Cuenta(usuario, undefined, saldoInicial);
    return this.cuentaRepository.guardar(cuenta);
  }

  /**
   * Obtener usuario por ID
   */
  async obtenerUsuario(id: string): Promise<Usuario | null> {
    return this.usuarioRepository.buscarPorId(id);
  }

  /**
   * Obtener cuenta por número
   */
  async obtenerCuenta(numero: string): Promise<Cuenta | null> {
    return this.cuentaRepository.buscarPorNumero(numero);
  }

  /**
   * Listar todas las cuentas de un usuario
   */
  async listarCuentasPorUsuario(usuarioId: string): Promise<Cuenta[]> {
    return this.cuentaRepository.buscarPorTitular(usuarioId);
  }

  /**
   * Listar todas las cuentas
   */
  async listarTodasLasCuentas(): Promise<Cuenta[]> {
    return this.cuentaRepository.listarTodos();
  }

  /**
   * Depositar dinero en una cuenta
   */
  async depositar(numeroCuenta: string, monto: number): Promise<Cuenta> {
    const cuenta = await this.cuentaRepository.buscarPorNumero(numeroCuenta);
    if (!cuenta) {
      throw new Error(`Cuenta no encontrada: ${numeroCuenta}`);
    }

    cuenta.depositar(new (await import('../value-object/Monto')).Monto(monto));
    return this.cuentaRepository.guardar(cuenta);
  }
}
