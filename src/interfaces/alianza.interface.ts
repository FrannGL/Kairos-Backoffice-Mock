export interface Alianza {
  alianzaCod: number;
  alianzaDesc: string;
}

export interface AlianzasResponse {
  success: boolean;
  mensaje: string;
  lista: Alianza[];
}
