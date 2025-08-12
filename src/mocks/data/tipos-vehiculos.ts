import type { VehiculoTiposResponse } from "../../interfaces/tipos-vehiculos.interface";

export const vehiculoTiposMock: VehiculoTiposResponse = {
  success: true,
  mensaje: "Lista de Tipos de Vehiculos",
  lista: [
    {
      codigo: "A",
      descripcion: "AUTO",
    },
    {
      codigo: "M",
      descripcion: "MOTO",
    },
  ],
};
