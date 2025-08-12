export interface Concesionario {
  concecionarioCod: number;
  concesionarioDesc: string;
}

export interface ConcesionarioResponse {
  lista: Concesionario[];
}
