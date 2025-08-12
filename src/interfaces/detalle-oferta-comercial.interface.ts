export interface OfertaVehiculo {
  tipoVehiculoCod: string;
  marcaCod: number;
  modeloCod: number;
  subModeloCod: number;
  ofertaVehiculoId: number;
  estadoCod: string;
  aniosAntiguedad: number;
  marcaDesc: string;
  modeloDesc: string;
  subModeloDesc: string;
  vehiculoEstadoDesc: string;
  vehiculoTipoDesc: string;
}

export interface OfertaPlazos {
  plazo: number;
  tasa: number;
  ltv: number;
  comisCobQuebrantoImp: number;
  comisCobQuebrantoPorc: number;
  comisCobQuebrantoImpMin: number;
  comisCobQuebrantoImpMax: number;
  comisCobSubsidioImp: number;
  comisCobSubsidioPorc: number;
  comisCobSubsidioMin: number;
  comisCobSubsidioMax: number;
}

export interface OfertaConcesionario {
  concNroAltamira: number;
  concNombre: string;
}

export interface DetalleOfertaComercial {
  success: boolean;
  mensaje: string;
  ofertaComercial: {
    nombre: string;
    subProductoCod: string;
    fechaVigDesde: string;
    fechaVigHasta: string;
    alianzaNroAltamira: number;
    alianzaNombre: string;
    subProductoDesc: string;
    subProductoEsUVA: string;
    subProductoEsBalloon: string;
    comisPagAlianzaImp: number;
    comisPagAlianzaPorc: number;
    comisPagAlianzaPorcImpMin: number;
    comisPagAlianzaPorcImpMax: number;
    comisPagConcImp: number;
    comisPagConcPorc: number;
    comisPagConcPorcImpMin: number;
    comisPagConcPorcImpMax: number;
    comisPagCartActivaPorc: number;
    gastosOtorgamiento: number;
    fechaCreacion: string;
    estado: string;
  };
  ofertasVehiculos: OfertaVehiculo[];
  ofertasPlazos: OfertaPlazos[];
  ofertasConcesionarios: OfertaConcesionario[];
}
