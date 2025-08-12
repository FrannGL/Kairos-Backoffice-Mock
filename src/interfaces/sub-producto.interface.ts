export interface SubProducto {
  subProdCod: string;
  subProdDesc: string;
  impMaxGe: number;
  plazoMin: number;
  plazoMax: number;
  porcIntMin: number;
  porcIntMax: number;
  esObligatorioGastoOtorg: string;
  destinoCod: string;
  esUVA: string;
  esBalloon: string;
}

export interface SubProductosResponse {
  success: boolean;
  mensaje: string;
  lista: SubProducto[];
}
