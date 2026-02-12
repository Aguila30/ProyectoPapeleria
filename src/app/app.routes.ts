import { Routes } from '@angular/router';
// Importaciones usando la ruta relativa desde la carpeta app
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { NuevaVentaComponent } from './components/nueva-venta/nueva-venta.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'nueva-venta', component: NuevaVentaComponent },
];