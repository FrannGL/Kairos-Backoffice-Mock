export interface EstadoVehiculo {
  codigo: string;
  descripcion: string;
}

export interface EstadosVehiculoResponse {
  success: boolean;
  mensaje: string;
  lista: EstadoVehiculo[];
}
