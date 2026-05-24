import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PortalPeliculasService {

  private http = inject(HttpClient);

  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com'
  private apiHost = 'imdb-top-100-movies.p.rapidapi.com'
  private apiKey = 'de2121a8c1mshd1376c34fee6a6ap126e22jsn4373b583b91c'

  getPeliculas() {
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': this.apiKey,
      'X-RapidAPI-Host': this.apiHost
    
    });

    return this.http.get(this.apiUrl, { headers });
  }
}
