import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Text } from '@angular/compiler';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QrServices {
  private http = inject(HttpClient);

  private apiUrl = 'https://qr57.p.rapidapi.com/generate'
  private apiHost = 'qr57.p.rapidapi.com'
  private apiKey = 'de2121a8c1mshd1376c34fee6a6ap126e22jsn4373b583b91c'

  getQr(enlace: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': this.apiKey,
      'X-RapidAPI-Host': this.apiHost
    });

    const body = {
      text: enlace,
      size: [300, 300],
      format: 'PNG'
    };

    return this.http.post(this.apiUrl, body, { headers });


  }

}
