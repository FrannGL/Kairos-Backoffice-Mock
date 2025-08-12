export interface MarcaVehiculo {
  codigo: number;
  descripcion: string;
}

export interface MarcasVehiculoResponse {
  success: boolean;
  mensaje: string;
  lista: MarcaVehiculo[];
}
