import type { MarcasVehiculoResponse } from "../../interfaces/marcas-vehiculo.interface";

export const marcasVehiculoMock: MarcasVehiculoResponse = {
  success: true,
  mensaje: "Lista de Marcas de Vehiculos",
  lista: [
    { codigo: 0, descripcion: "TODOS" },
    { codigo: 63, descripcion: "AGRALE" },
    { codigo: 3, descripcion: "ALFA ROMEO" },
    { codigo: 6, descripcion: "AUDI" },
    { codigo: 118, descripcion: "BAIC" },
  ],
};
