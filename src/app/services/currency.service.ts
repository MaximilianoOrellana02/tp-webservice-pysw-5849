import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {

  private http = inject(HttpClient);

  private apiUrl = 'https://api.apilayer.com/currency_data/convert'
  private apiKey = '18J3Fd5JkSvZUCpNb3uo1YlH1gg61rYz'

  convertirDivisa(from: string, to: string, amount: number): Observable<any> {
    const headers = new HttpHeaders().set('apikey', this.apiKey);

    const url = `${this.apiUrl}?to=${to}&from=${from}&amount=${amount}`;

    return this.http.get(url, {headers});
  }
}
