import { Banco } from "src/banco/entities/banco.interface";

export class CreatePolizaDto {
  numeroDocumento: string;
  cuota?: string;
  empresaPaga?: string;
  referencia?: string;
  medio?: string;
  banco?: Banco;
  numeroOperacion?: string;
  fecha?: string;
  moneda?: string;
  importe?: number;
  tipoCambio?: number;
  equivalenteSoles?: number;
}