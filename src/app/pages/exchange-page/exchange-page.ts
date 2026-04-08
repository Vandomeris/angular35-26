import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ExchangeService } from '../../services/exchange-service';
import { ExchangeApi } from '../../../types/Exchange';
import { CurrencyPipe, KeyValuePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-exchange-page',
  imports: [KeyValuePipe, FormsModule, CurrencyPipe],
  templateUrl: './exchange-page.html',
  styleUrl: './exchange-page.css',
})
export class ExchangePage implements OnInit {
  private exchangeService = inject(ExchangeService);

  InputFrom = signal<number | null>(null);

  Valuta = signal('');

  Rates = signal<ExchangeApi | null>(null);

  Result = computed(() => {
    const inputFrom = this.InputFrom();
    const rates = this.Rates();

    if (inputFrom && rates && this.Valuta()) {
      return inputFrom * rates.eur[this.Valuta()];
    } else {
      return null;
    }
  });

  ngOnInit(): void {
    this.exchangeService.getRates().subscribe((rates) => {
      this.Rates.set(rates);
    });
  }
}
