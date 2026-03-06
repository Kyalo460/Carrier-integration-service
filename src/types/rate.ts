export interface Address {
  city: string;
  postalCode: string;
  country: string;
}

export interface Package {
  weight: number;
  length: number;
  width: number;
  height: number;
}

export interface RateRequest {
  origin: Address;
  destination: Address;
  package: Package;
  serviceLevel?: string;
}

export interface RateQuote {
  carrier: string;
  service: string;
  price: number;
  currency: string;
  estimatedDays?: number;
}
