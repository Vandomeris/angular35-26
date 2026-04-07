import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ExchangeApi } from '../../types/Exchange';

@Injectable({
  providedIn: 'root',
})
export class ExchangeService {
  private http = inject(HttpClient);

  getRates() {
    return this.http.get<ExchangeApi>(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json',
    );
  }
}
