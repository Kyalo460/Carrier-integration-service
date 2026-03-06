import { RateQuote, RateRequest } from "../types/rate";

export interface Carrier {
  name: string;
  getRates(request: RateRequest): Promise<RateQuote[]>;
}
