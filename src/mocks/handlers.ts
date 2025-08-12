import { http, HttpResponse } from "msw";
import {
  concesionariosMock,
  estadosVehiculoMock,
  marcasVehiculoMock,
  subproductosMock,
  userInfoMock,
  vehiculoTiposMock,
  ofertaComercialMock,
  alianzasMock,
} from "./data";

export const BASE_URL = "/api";

export const handlers = [
  http.get(`${BASE_URL}/security/userInfo`, () => {
    return HttpResponse.json(userInfoMock);
  }),

  http.get(`${BASE_URL}/subproducto`, () => {
    return HttpResponse.json(subproductosMock);
  }),

  http.get(`${BASE_URL}/vehiculo/tipos`, () => {
    return HttpResponse.json(vehiculoTiposMock);
  }),

  http.get(`${BASE_URL}/vehiculo/estados`, () => {
    return HttpResponse.json(estadosVehiculoMock);
  }),

  http.get(`${BASE_URL}/concesionario`, () => {
    return HttpResponse.json(concesionariosMock);
  }),

  http.get(`${BASE_URL}/vehiculo/marcas`, () => {
    return HttpResponse.json(marcasVehiculoMock);
  }),

  http.get(`${BASE_URL}/ofertacomercial/buscar`, () => {
    return HttpResponse.json(ofertaComercialMock);
  }),

  http.get(`${BASE_URL}/alianza`, () => {
    return HttpResponse.json(alianzasMock);
  }),
];
