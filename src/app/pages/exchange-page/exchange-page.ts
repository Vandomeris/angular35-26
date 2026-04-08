import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ExchangeService } from '../../services/exchange-service';
import { ExchangeApi, ExchangeApiNew } from '../../../types/Exchange';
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

  Valuta_From = signal('');
  Valuta_To = signal('');

  Rates = signal<ExchangeApiNew | null>(null);

  Exchange_Rate = computed(() => {
    const valFrom = this.Valuta_From();
    const valTo = this.Valuta_To();
    const rates = this.Rates();
    if (valFrom && valTo && rates) {
      return rates[valFrom].rate / rates[valTo].rate;
    }
    return null;
  });

  Result = computed(() => {
    const inputFrom = this.InputFrom();
    const rate = this.Exchange_Rate();

    if (inputFrom && rate) {
      return inputFrom / rate;
    } else {
      return null;
    }
  });

  ngOnInit(): void {
    this.exchangeService.getRatesWithFullNames().subscribe((result) => {
      this.Rates.set(result);
    });
  }
}
