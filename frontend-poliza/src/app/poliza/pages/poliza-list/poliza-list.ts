import { Component, inject, input } from '@angular/core';
import { CreatePoliza, Poliza } from '../../interfaces/poliza.interface';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { PolizaDetalleModal } from '../../../components/poliza-detalle-modal/poliza-detalle-modal';
import { PolizaService } from '../../services/poliza.service';

@Component({
  selector: 'poliza-list',
  imports: [
    DatePipe,
    DecimalPipe,
    DialogModule,
    PolizaDetalleModal
  ],
  templateUrl: './poliza-list.html',
})
export class PolizaList {

  private dialog = inject(Dialog);
  public polizaService = inject(PolizaService);

  bancos = this.polizaService.bancos;

  poliza = input.required<Poliza[]>();

  crearNuevaPoliza() {
    const dialogRef = this.dialog.open(PolizaDetalleModal, {
      data: {
        numeroDocumento: '',
        empresaPaga: '',
        numeroOperacion: '',
        banco: null,
        fecha: new Date(),
        moneda: '',
        cuota: '',
        importe: 0,
        equivalenteSoles: 0
      }
    });

    dialogRef.closed.subscribe(result => {
      if (result) {
        this.polizaService.createPoliza(result as CreatePoliza).subscribe({
          next: () => {
            console.log('¡Guardado con éxito!');
            this.polizaService.loadPolizas({}, true); // recarga la lista completa para actualizar empresas únicas
          },
          error: (error) => {
            console.error('Error al guardar:', error);
          }
        })
      }
    });
  }


  verDetalle(polizaItem: Poliza) {
    const dialogRef = this.dialog.open(PolizaDetalleModal, {
      data: { ...polizaItem },
      backdropClass: ['bg-slate-900/60', 'backdrop-blur-sm'],
      panelClass: 'flex-center'
    })

    dialogRef.closed.subscribe(result => {
      if (result) {
        const updatedPoliza = { ...polizaItem, ...result } as Poliza;
        this.polizaService.updatePoliza(`${updatedPoliza.id}`, updatedPoliza).subscribe({
          next: () => {
            console.log('¡Actualizado con éxito!');
            this.polizaService.loadPolizas({});
          },
          error: (error) => console.error('Error al actualizar:', error)
        })
      }
    });
  }

  eliminar(idPoliza: number) {
    this.polizaService.deletePoliza(`${idPoliza}`).subscribe({
      next: () => {
        console.log('¡Eliminado con éxito!');
        this.polizaService.loadPolizas({});
      },
      error: (error) => console.error('Error al eliminar:', error)
    })

  }


}
