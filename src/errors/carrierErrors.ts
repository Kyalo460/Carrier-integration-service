export class CarrierError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CarrierError";
  }
}

export class CarrierAuthError extends CarrierError {
  constructor(message = "Carrier authentication failed") {
    super(message);
    this.name = "CarrierAuthError";
  }
}

export class CarrierAPIError extends CarrierError {
  constructor(message = "Carrier API request failed") {
    super(message);
    this.name = "CarrierAPIError";
  }
}

export class CarrierTimeoutError extends CarrierError {
  constructor(message = "Carrier request timed out") {
    super(message);
    this.name = "CarrierTimeoutError";
  }
}
