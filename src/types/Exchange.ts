export interface ExchangeApi {
  date: string;
  eur: Record<string, number>;
}

interface ExchangeNameRate {
  name: string;
  rate: number;
}

export type ExchangeApiNew = Record<string, ExchangeNameRate>;
