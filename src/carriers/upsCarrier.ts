import { Carrier } from "./carrier";
import { RateRequest, RateQuote } from "../types/rate";
import { UPSAuth } from "../auth/upsAuth";
import { HttpClient } from "../http/httpClient";
import {
  CarrierAPIError,
  CarrierAuthError,
  CarrierTimeoutError,
} from "../errors/carrierErrors";

export class UPSCarrier implements Carrier {
  name = "UPS";

  constructor(
    private httpClient: HttpClient,
    private auth: UPSAuth,
  ) {}

  async getRates(request: RateRequest): Promise<RateQuote[]> {
    try {
      const token = await this.auth.getToken();

      const payload = this.buildUPSRequest(request);

      const data = await this.httpClient.post<any>("/rating", payload, {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      });

      return this.parseUPSResponse(data);
    } catch (error: any) {
      if (error.code === "ECONNABORTED") {
        throw new CarrierTimeoutError();
      }

      if (error.response?.status === 401) {
        throw new CarrierAuthError();
      }

      throw new CarrierAPIError();
    }
  }

  private buildUPSRequest(request: RateRequest) {
    return {
      RateRequest: {
        Shipment: {
          Shipper: {
            Address: {
              City: request.origin.city,
              PostalCode: request.origin.postalCode,
              CountryCode: request.origin.country,
            },
          },
          ShipTo: {
            Address: {
              City: request.destination.city,
              PostalCode: request.destination.postalCode,
              CountryCode: request.destination.country,
            },
          },
          Package: {
            Dimensions: {
              Length: request.package.length,
              Width: request.package.width,
              Height: request.package.height,
            },
            PackageWeight: {
              Weight: request.package.weight,
            },
          },
        },
      },
    };
  }

  private parseUPSResponse(data: any): RateQuote[] {
    const shipments = data?.RateResponse?.RatedShipment ?? [];

    return shipments.map((shipment: any) => ({
      carrier: "UPS",
      service: shipment.Service?.Code,
      price: Number(shipment.TotalCharges?.MonetaryValue),
      currency: shipment.TotalCharges?.CurrencyCode,
    }));
  }
}
