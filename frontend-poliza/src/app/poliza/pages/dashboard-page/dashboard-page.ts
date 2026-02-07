import { Component, inject } from '@angular/core';
import { PolizaFilter } from "../poliza-filter/poliza-filter";
import { PolizaService } from '../../services/poliza.service';

import { PolizaList } from "../poliza-list/poliza-list";

@Component({
  selector: 'app-dashboard-page',
  imports: [PolizaFilter, PolizaList],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  polizaService = inject(PolizaService);
}
