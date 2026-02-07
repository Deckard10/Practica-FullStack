import { Component, computed, input, signal, inject } from '@angular/core';
import { Poliza } from '../../interfaces/poliza.interface';
import { PolizaService } from '../../services/poliza.service';

@Component({
  selector: 'poliza-filter',
  imports: [],
  templateUrl: './poliza-filter.html',
})
export class PolizaFilter {

  poliza = input.required<Poliza[]>();


   polizaService = inject(PolizaService);

  bancos = this.polizaService.bancos;
  empresaSeleccionada = signal<string | null>(null);
  bancoSeleccionado = signal<string | null>(null);
  monedaSeleccionada = signal<string | null>(null);
  fechaInicio = signal<string | null>(null);
  fechaFin = signal<string | null>(null);
  empresasUnicas = this.polizaService.empresasUnicas;


  seleccionarEmpresa(nombre: string | null) {
    this.empresaSeleccionada.set(nombre);
    console.log('Filtrando por:', nombre);
  }

  seleccionarBanco(nombre: string | null) {
    this.bancoSeleccionado.set(nombre);
    console.log('Filtrando por banco:', nombre);
  }

  seleccionarMoneda(nombre: string | null) {
    this.monedaSeleccionada.set(nombre);
    console.log('Filtrando por moneda:', nombre);
  }


  aplicarFiltros() {
    const filtros = {
      empresa: this.empresaSeleccionada(),
      banco: this.bancoSeleccionado(),
      moneda: this.monedaSeleccionada(),
      fechaInicio: this.fechaInicio(),
      fechaFin: this.fechaFin(),
    };
    console.log('Aplicando filtros:', filtros);
    this.polizaService.loadPolizas(filtros);
  }

  limpiarFiltros() {
    this.empresaSeleccionada.set('');
    this.bancoSeleccionado.set('');
    this.monedaSeleccionada.set('');
    this.fechaInicio.set('');
    this.fechaFin.set('');

    // Recargar todas las pólizas sin filtros
    this.polizaService.loadPolizas({});
  }


  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (file) {
      this.polizaService.importarExcel(file).subscribe({
        next: (res) => {
          console.log('Archivo importado correctamente', res);
          // Opcional: recargar la lista después de importar
          this.polizaService.loadPolizas({}, true);
          this.polizaService.loadBancos();
        },
        error: (err) => {
          console.error('Error al importar Excel', err);
        },
      });
    }
  }

}
