import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { FilterPolizaDto } from '../interfaces/filter.interface';
import { Banco, CreatePoliza, Poliza } from '../interfaces/poliza.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PolizaService {
  private http = inject(HttpClient);

  polizasList = signal<Poliza[]>([]);
  polizasMaster = signal<Poliza[]>([]);
  bancos = signal<Banco[]>([]);
  polizaLoading = signal(false);
  filtros = signal<FilterPolizaDto>({}); // opcional para efecto reactivo

  private apiUrl = 'http://localhost:3000/api';

  constructor() {
    this.loadPolizas({}, true); // carga inicial sin filtros
    this.loadBancos();
  }


  empresasUnicas = computed(() => {
    const nombres = this.polizasMaster().map(p => p.empresaPaga);
    return [... new Set(nombres)].filter(e => !!e).sort();
  })

  importarExcel(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    

    return this.http.post(`${this.apiUrl}/polizas/importar-excel`, formData)
  }

  createPoliza(newPoliza: CreatePoliza) {
    return this.http.post<Poliza>(`${this.apiUrl}/polizas`, newPoliza);
  }

  loadPolizas(filtros: FilterPolizaDto, updateMaster: boolean = false) {
    this.polizaLoading.set(true);

    let params = new HttpParams();
    Object.entries(filtros).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, value);
      }
    });

    this.http.get<Poliza[]>(`${this.apiUrl}/polizas`, { params }).subscribe({
      next: (res) => {
        this.polizasList.set(res); // actualizamos la señal
        if (updateMaster) {
          this.polizasMaster.set(res); // guardamos la lista maestra sin filtros
        }
        this.polizaLoading.set(false);
      },
      error: () => {
        this.polizaLoading.set(false);
      }
    })
  }

  loadBancos() {
    return this.http.get<Banco[]>(`${this.apiUrl}/bancos`).
    subscribe(b => this.bancos.set(b));
  }

  setFiltros(filtros: FilterPolizaDto) {
    this.filtros.set(filtros);
    this.loadPolizas(filtros); // recarga con nuevos filtros
  }

  updatePoliza(id: string, data: Partial<Poliza>) {
    return this.http.patch(`${this.apiUrl}/polizas/${id}`, data);
  }

  deletePoliza(id: string) {
    return this.http.delete(`${this.apiUrl}/polizas/${id}`);
  }



}
