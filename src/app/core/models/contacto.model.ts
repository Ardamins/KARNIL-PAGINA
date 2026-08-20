export interface ContactoRequest {
  nombre: string;
  correo: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

export interface ContactoResponse {
  id: number;
  mensajeEstado: string;
}
