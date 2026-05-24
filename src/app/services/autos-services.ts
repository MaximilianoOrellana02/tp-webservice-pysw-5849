import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AutosService {
  private http = inject(HttpClient);
  
  // ¡Acordate de poner tu clave real acá!
  private apiKey = 'de2121a8c1mshd1376c34fee6a6ap126e22jsn4373b583b91c'; 
  private apiHost = 'car-specs.p.rapidapi.com';

  private getHeaders() {
    return new HttpHeaders({
      'X-RapidAPI-Key': this.apiKey,
      'X-RapidAPI-Host': this.apiHost
    });
  }

  // Método para obtener todas las marcas
  getMarcas() {
    // Nota: Verificá el endpoint exacto en la web de RapidAPI
    const url = 'https://car-specs.p.rapidapi.com/v2/cars/makes'; 
    return this.http.get(url, { headers: this.getHeaders() });
  }

  // Método para obtener los modelos de una marca específica
  getModelosPorMarca(marcaId: string) {
    const url = `https://car-specs.p.rapidapi.com/v2/cars/makes/${marcaId}/models`;
    return this.http.get(url, { headers: this.getHeaders() });
  }
}