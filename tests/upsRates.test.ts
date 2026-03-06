import { describe, it, expect, vi } from "vitest";
import { UPSCarrier } from "../src/carriers/upsCarrier";
import { UPSAuth } from "../src/auth/upsAuth";
import { HttpClient } from "../src/http/httpClient";

describe("UPSCarrier", () => {
  const mockRequest = {
    origin: { city: "NY", postalCode: "10001", country: "US" },
    destination: { city: "LA", postalCode: "90001", country: "US" },
    package: { weight: 2, length: 10, width: 8, height: 4 },
  };

  it("should return normalized rate quotes", async () => {
    const mockHttp = {
      post: vi.fn().mockResolvedValue({
        RateResponse: {
          RatedShipment: [
            {
              Service: { Code: "03" },
              TotalCharges: {
                MonetaryValue: "15.50",
                CurrencyCode: "USD",
              },
            },
          ],
        },
      }),
    } as unknown as HttpClient;

    const auth = new UPSAuth();

    const carrier = new UPSCarrier(mockHttp, auth);

    const rates = await carrier.getRates({
      origin: { city: "NY", postalCode: "10001", country: "US" },
      destination: { city: "LA", postalCode: "90001", country: "US" },
      package: { weight: 2, length: 10, width: 8, height: 4 },
    });

    expect(rates.length).toBe(1);
    expect(rates[0].carrier).toBe("UPS");
    expect(rates[0].price).toBe(15.5);
  });

  it("should parse multiple rate options", async () => {
    const mockHttp = {
      post: vi.fn().mockResolvedValue({
        RateResponse: {
          RatedShipment: [
            {
              Service: { Code: "03" },
              TotalCharges: {
                MonetaryValue: "15.50",
                CurrencyCode: "USD",
              },
            },
            {
              Service: { Code: "02" },
              TotalCharges: {
                MonetaryValue: "25.75",
                CurrencyCode: "USD",
              },
            },
          ],
        },
      }),
    } as any;

    const carrier = new UPSCarrier(mockHttp, new UPSAuth());

    const rates = await carrier.getRates(mockRequest);

    expect(rates.length).toBe(2);
  });

  it("should reuse token until expiry", async () => {
    const auth = new UPSAuth();

    const token1 = await auth.getToken();
    const token2 = await auth.getToken();

    expect(token1).toBe(token2);
  });

  it("should throw CarrierAPIError when API fails", async () => {
    const mockHttp = {
      post: vi.fn().mockRejectedValue(new Error("API failure")),
    } as any;

    const carrier = new UPSCarrier(mockHttp, new UPSAuth());

    await expect(carrier.getRates(mockRequest)).rejects.toThrow(
      "Carrier API request failed",
    );
  });

  it("should throw timeout error", async () => {
    const mockHttp = {
      post: vi.fn().mockRejectedValue({
        code: "ECONNABORTED",
      }),
    } as any;

    const carrier = new UPSCarrier(mockHttp, new UPSAuth());

    await expect(carrier.getRates(mockRequest)).rejects.toThrow(
      "Carrier request timed out",
    );
  });
});
