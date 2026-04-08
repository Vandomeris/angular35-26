import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ExchangeApi } from '../../types/Exchange';
import { forkJoin, map } from 'rxjs';

type newItem = [
  string,
  {
    name: string;
    rate: number;
  },
];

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

  getFullNames() {
    return this.http.get<Record<string, string>>(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json',
    );
  }

  getRatesWithFullNames() {
    return forkJoin({
      rates: this.getRates(),
      names: this.getFullNames(),
    }).pipe(
      map(({ rates, names }) => {
        const ratesArray = Object.entries(rates.eur);
        const ratesNamesArray = ratesArray.map(([code, rate]) => {
          let newItem: newItem | null = null;
          if (names[code]) {
            newItem = [
              code,
              {
                name: names[code],
                rate: rate,
              },
            ];
          }
          return newItem;
        });
        return Object.fromEntries(ratesNamesArray.filter((item) => item !== null));
      }),
    );
  }
}
