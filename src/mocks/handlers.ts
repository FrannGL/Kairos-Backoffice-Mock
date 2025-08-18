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
import { ENDPOINTS } from "@/constants/endpoints";

export const handlers = [
  http.get(ENDPOINTS.userInfo, () => HttpResponse.json(userInfoMock)),
  http.get(ENDPOINTS.subproducto, () => HttpResponse.json(subproductosMock)),
  http.get(ENDPOINTS.vehiculoTipos, () => HttpResponse.json(vehiculoTiposMock)),
  http.get(ENDPOINTS.vehiculoEstados, () =>
    HttpResponse.json(estadosVehiculoMock)
  ),
  http.get(ENDPOINTS.concesionario, () =>
    HttpResponse.json(concesionariosMock)
  ),
  http.get(ENDPOINTS.vehiculoMarcas, () =>
    HttpResponse.json(marcasVehiculoMock)
  ),
  http.get(ENDPOINTS.ofertaComercialBuscar, () =>
    HttpResponse.json(ofertaComercialMock)
  ),
  http.get(ENDPOINTS.alianza, () => HttpResponse.json(alianzasMock)),
];
