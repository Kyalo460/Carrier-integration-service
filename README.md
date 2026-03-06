## Shipping Rate Service

### Overview

This project implements a small service that accepts shipping rate requests, sends them to a carrier API, and returns standardized rate quotes.

The goal of the project is to demonstrate clean service design, input validation, and external API integration. The service currently integrates with UPS but is structured so that additional carriers can be added easily.

The project is built with Node.js and TypeScript.

### Design Decisions

#### Carrier Abstraction

A Carrier interface was introduced to define a consistent contract for carrier integrations.

export interface Carrier {
name: string;
getRates(request: RateRequest): Promise<RateQuote[]>;
}

This allows additional carriers (such as FedEx or DHL) to be added without modifying the service logic. Each carrier implementation is responsible for translating between the internal request format and the carrier-specific API format.

#### Separation of Concerns

The project separates responsibilities into different modules:

RateService – orchestrates the process of retrieving rates.

Carrier implementations – handle communication with carrier APIs.

Authentication – manages carrier authentication tokens.

HTTP client – centralizes external HTTP requests.

Validation – validates incoming requests.

This separation keeps each component small, testable, and easier to maintain.

#### Request Validation

Incoming requests are validated using Zod.

This ensures that invalid requests are rejected before reaching the business logic and provides strong type safety within the application.

#### HTTP Abstraction

External API calls are handled through a small HTTP client wrapper around Axios.

This abstraction makes it easier to mock HTTP requests in tests and prevents the carrier implementations from being tightly coupled to Axios.

#### Authentication Handling

UPS authentication is handled by a dedicated UPSAuth class which retrieves and caches the OAuth token until it expires. This prevents unnecessary authentication calls for every rate request.

### How to Run the Project

#### 1. Install dependencies

npm install

#### 2. Run tests

Tests are written using Vitest.

npm run test

#### Example Request

{
"origin": {
"postalCode": "10001",
"country": "US"
},
"destination": {
"postalCode": "90001",
"country": "US"
},
"weight": 5
}

#### Example Response

[
{
"carrier": "UPS",
"service": "Ground",
"cost": 12.45,
"currency": "USD",
"estimatedDays": 3
}
]

### What I Would Improve Fiven More Time

#### Mock values for api

I could have followed the documentation and have request that are similar to the documented requests and also mimic the response. This wasn't crucial in my approach because I wasn't calling the actual API.

#### Integration Tests

Currently the tests focus on unit testing the service logic. With more time, integration tests could be added to validate the full request flow and carrier integrations.

#### Configuration and Environment Management

Carrier configuration (API endpoints, credentials, timeouts) could be externalized into environment variables or configuration files.

#### Logging and Observability

Structured logging and request tracing would improve monitoring and debugging in production environments.
