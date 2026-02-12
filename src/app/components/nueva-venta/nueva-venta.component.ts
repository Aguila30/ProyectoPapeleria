import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nueva-venta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nueva-venta.component.html', 
  styleUrl: './nueva-venta.component.css'// Verifica que este nombre sea exacto
})
export class NuevaVentaComponent { }