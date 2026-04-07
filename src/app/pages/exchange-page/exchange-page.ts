import { Component, inject, OnInit, signal } from '@angular/core';
import { ExchangeService } from '../../services/exchange-service';
import { ExchangeApi } from '../../../types/Exchange';

@Component({
  selector: 'app-exchange-page',
  imports: [],
  templateUrl: './exchange-page.html',
  styleUrl: './exchange-page.css',
})
export class ExchangePage implements OnInit {
  private exchangeService = inject(ExchangeService);

  Rates = signal<ExchangeApi | null>(null);

  ngOnInit(): void {
    this.exchangeService.getRates().subscribe((rates) => {
      this.Rates.set(rates);
    });
  }
}
