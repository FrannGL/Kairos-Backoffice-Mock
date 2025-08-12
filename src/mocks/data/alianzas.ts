import type { AlianzasResponse } from "../../interfaces/alianza.interface";

export const alianzasMock: AlianzasResponse = {
  success: true,
  mensaje: "Lista de Alianzas",
  lista: [
    {
      alianzaCod: 2633262,
      alianzaDesc: "BETA MOTOR ARG SA BETA MOTOR ARGENTINA",
    },
    {
      alianzaCod: 8359445,
      alianzaDesc: "CORVEN MOTORS ARGENTCORVEN MOTORS ARGENT",
    },
    { alianzaCod: 24959186, alianzaDesc: "FAMSA FAMSA FABRICA ARGENT" },
    {
      alianzaCod: 6114971,
      alianzaDesc: "GILERA MOTORS ARG GILERA MOTORS ARGENT",
    },
    { alianzaCod: 25811056, alianzaDesc: "LION VENTU LION VENTURES SA" },
  ],
};
