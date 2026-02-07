export interface Poliza {
  id: number;
  numeroDocumento: string;
  cuota: string;
  empresaPaga: string;
  referencia?: string;
  medio: string;
  banco: Banco ;
  numeroOperacion?: string;
  fecha: string;
  moneda: string;
  importe: number;
  tipoCambio: number;
  equivalenteSoles: number;
}

export interface CreatePoliza {
  numeroDocumento: string;
  cuota: string;
  empresaPaga: string;
  referencia?: string;
  medio: string;
  banco: string;
  numeroOperacion?: string;
  fecha: string;
  moneda: string;
  importe: number;
  tipoCambio: number;
  equivalenteSoles: number ;
}

export interface Banco {
  id: number;
  nombre: string;
}



