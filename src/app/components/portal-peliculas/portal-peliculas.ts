import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalPeliculasService } from '../../services/portal-peliculas-service';

@Component({
  selector: 'app-portal-peliculas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portal-peliculas.html',
  styleUrl: './portal-peliculas.css',
})
export class PortalPeliculas implements OnInit {

  private peliculasService = inject(PortalPeliculasService);
  private cd = inject(ChangeDetectorRef);

  peliculas: any[] = [];

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas() {
    this.peliculasService.getPeliculas().subscribe({
      next: (response: any) => {

        console.log("RESPUESTA:", response);

        this.peliculas = [...response];

        this.cd.detectChanges();

      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}