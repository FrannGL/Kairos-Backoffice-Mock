import type { DetalleOfertaComercial } from "./detalle-oferta-comercial.interface";

export interface OfertaComercialItem {
  success: boolean;
  ofertaCod: number;
  nombre: string;
  subProductoCod: string;
  subProductoDesc: string;
  fechaVigDesde: string;
  paginasTotales: number;
  detalle: DetalleOfertaComercial;
}

export interface OfertaComercial {
  content: OfertaComercialItem[];
}
