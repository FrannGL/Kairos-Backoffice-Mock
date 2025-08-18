import type { AlianzasResponse } from "@/interfaces/alianza.interface";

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
      alianzaDesc: "CORVEN MOTORS ARGENTCORVEN MOTORS ARG",
    },
    { alianzaCod: 24959186, alianzaDesc: "FAMSA FAMSA FABRICA ARGENT" },
    {
      alianzaCod: 6114971,
      alianzaDesc: "GILERA MOTORS ARG GILERA MOTORS ARGENT",
    },
    { alianzaCod: 25811056, alianzaDesc: "LION VENTU LION VENTURES SA" },
    {
      alianzaCod: 4729183,
      alianzaDesc: "KTM MOTOR ARG KTM MOTOS ARGENTINA",
    },
    {
      alianzaCod: 9823647,
      alianzaDesc: "HONDA ARG HONDA MOTORS S.A.",
    },
    {
      alianzaCod: 1582739,
      alianzaDesc: "YAMAHA MOTOR ARG YAMAHA MOTORS ARGENTINA",
    },
    {
      alianzaCod: 7649201,
      alianzaDesc: "SUZUKI ARG SUZUKI MOTOR ARGENTINA",
    },
  ],
};
