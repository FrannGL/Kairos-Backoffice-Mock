export interface VehiculoTipo {
  codigo: string;
  descripcion: string;
}

export interface VehiculoTiposResponse {
  success: boolean;
  mensaje: string;
  lista: VehiculoTipo[];
}
