import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Poliza } from '../../poliza/interfaces/poliza.interface';
import { PolizaService } from '../../poliza/services/poliza.service';

@Component({
  selector: 'app-poliza-detalle-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './poliza-detalle-modal.html',
})
export class PolizaDetalleModal {
  polizaService = inject(PolizaService);

  bancos = this.polizaService.bancos;

  constructor(
    public dialogRef: DialogRef,
    @Inject(DIALOG_DATA) public data: Poliza
  ) { }

  compareBanco(b1: any, b2: any) {
  return b1 && b2 ? b1.id === b2.id : b1 === b2;
}

  cerrar() {
    this.dialogRef.close();
  }

  guardar() {
    if (!this.data.numeroDocumento || this.data.importe <= 0) {
      alert('Por favor complete los campos obligatorios');
      return;
    }
    this.dialogRef.close({...this.data});
  }


}
