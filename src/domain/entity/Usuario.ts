import { v4 as uuidv4 } from 'uuid';

/**
 * Entidad: Usuario
 * Representa a un cliente del banco
 */
export class Usuario {
  private readonly _id: string;
  private _nombre: string;
  private _email: string;
  private readonly _fechaCreacion: Date;

  constructor(nombre: string, email: string, id?: string) {
    this._id = id || uuidv4();
    this._nombre = nombre;
    this._email = email;
    this._fechaCreacion = new Date();
  }

  get id(): string {
    return this._id;
  }

  get nombre(): string {
    return this._nombre;
  }

  get email(): string {
    return this._email;
  }

  get fechaCreacion(): Date {
    return this._fechaCreacion;
  }

  actualizarNombre(nombre: string): void {
    this._nombre = nombre;
  }

  actualizarEmail(email: string): void {
    this._email = email;
  }
}
