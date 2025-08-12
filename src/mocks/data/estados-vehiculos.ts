import type { EstadosVehiculoResponse } from "../../interfaces/estado-vehiculo.interface";

export const estadosVehiculoMock: EstadosVehiculoResponse = {
  success: true,
  mensaje: "Lista de Estados de Vehiculos",
  lista: [
    { codigo: "0", descripcion: "0KM" },
    { codigo: "U", descripcion: "USADO" },
  ],
};
