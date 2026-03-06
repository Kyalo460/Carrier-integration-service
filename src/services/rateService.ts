import { Carrier } from "../carriers/carrier";
import { RateRequest, RateQuote } from "../types/rate";
import { rateRequestSchema } from "../validation/schemas";

export class RateService {
  constructor(private carrier: Carrier) {}

  async getRates(request: RateRequest): Promise<RateQuote[]> {
    const validatedRequest = rateRequestSchema.parse(request);

    const rates = await this.carrier.getRates(validatedRequest);

    return rates;
  }
}
