import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TtsService {

  private apiUrl = 'https://open-ai-text-to-speech1.p.rapidapi.com/';

  constructor(private http: HttpClient) {}

  convertirTexto(texto: string): Observable<Blob> {

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': 'de2121a8c1mshd1376c34fee6a6ap126e22jsn4373b583b91c',
      'X-RapidAPI-Host': 'open-ai-text-to-speech1.p.rapidapi.com'
    });

    const body = {
      model: 'tts-1',
      input: texto,
      voice: 'alloy'
    };

    return this.http.post(this.apiUrl, body, {
      headers,
      responseType: 'blob'
    });
  }
}