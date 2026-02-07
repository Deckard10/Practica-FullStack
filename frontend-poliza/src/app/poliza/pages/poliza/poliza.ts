import { Component, computed, OnInit, signal } from '@angular/core';

import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-poliza',
  imports: [CommonModule],
  templateUrl: './poliza.html',
  styleUrl: './poliza.css',
})
export class Poliza implements OnInit {
  polizas = signal<Poliza[]>([]);
  loading = false;
  mensaje = '';
  exito = false;
  empresaSeleccionada = signal<string | null>(null);
  bancoSeleccionado = signal<string | null>(null);

  // bancosUnicos = computed(() => {
  //   // const nombres = this.polizas().map(p => p.banco);
  //   return [...new Set(nombres)].filter(b => !!b).sort();
  // })

  // empresasUnicas = computed(() => {
  //   const nombres = this.polizas().map(p => p.empresaPaga);
  //   return [... new Set(nombres)].filter(e => !!e).sort();
  // })

  constructor() { }

  ngOnInit() {
    // this.cargarPolizas();
  }

  // cargarPolizas() {

  //   this.loading = true;
  //   this.polizaService.getPolizas().subscribe({
  //     next: (data) => {
  //       this.polizas.set(data);
  //       this.loading = false;
  //     },
  //     error: (e) => {
  //       console.log("Error al cargar pólizas", e);
  //       this.loading = false;
  //     }
  //   })
  // }

    // 2. Función para cambiar la selección
  seleccionarEmpresa(nombre: string | null) {
    this.empresaSeleccionada.set(nombre);
    console.log('Filtrando por:', nombre);
  }

  seleccionarBanco(nombre: string | null) {
    this.bancoSeleccionado.set(nombre);
    console.log('Filtrando por banco:', nombre);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.loading = true;
    this.mensaje = '';
    this.exito = false;

    // this.polizaService.importarExcel(file).subscribe({
    //   next: () => {
    //     this.mensaje = 'Archivo importado correctamente';
    //     this.loading = false;
    //     // Opcional: resetear el input de archivo
    //     this.exito = true;
    //     event.target.value = '';
    //   },
    //   error: () => {
    //     this.mensaje = 'Error al importar el archivo';
    //     this.exito = false;
    //     this.loading = false;
    //   }
    // })
  }


  limpiar() {
    this.mensaje = '';
    this.exito = false;
    this.loading = false;
  }
}
