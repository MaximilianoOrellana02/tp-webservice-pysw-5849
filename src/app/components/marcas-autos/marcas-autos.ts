import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { AutosService } from '../../services/autos-services';

@Component({
  selector: 'app-marcas-autos',
  standalone: true,
  imports: [],
  templateUrl: './marcas-autos.html',
  styleUrl: './marcas-autos.css',
})
export class MarcasAutos implements OnInit {
  private autosService = inject(AutosService);

  marcas: any[] = [];
  modelosSeleccionados: any[] = [];
  marcaActual: string = '';

  private cd = inject(ChangeDetectorRef)

  ngOnInit(): void {
    this.cargarMarcas();
  }

  cargarMarcas() {
    this.autosService.getMarcas().subscribe({
      next: (response: any) => {
        this.marcas = [...response];

        this.cd.detectChanges();
      },
      error: (err) => console.error('Error al cargar marcas:', err),
    });
  }

  verModelos(marcaNombre: string, marcaId: string) {
    this.marcaActual = marcaNombre;
    this.modelosSeleccionados = []; // Limpia la lista anterior

    this.autosService.getModelosPorMarca(marcaId).subscribe({
      next: (response: any) => {
        this.modelosSeleccionados = [...response];
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
      },
    });
  }
}
