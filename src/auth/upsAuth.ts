import { config } from "../config/config";

export class UPSAuth {
  private token?: string;
  private tokenExpiry?: Date;

  public async getToken(): Promise<string> {
    if (this.token && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.token;
    }

    return this.fetchToken();
  }

  private async fetchToken(): Promise<string> {
    const clientId = config.ups.clientId;
    const clientSecret = config.ups.clientSecret;

    // Simulated UPS OAuth response
    const response = {
      access_token: `mocked-ups-token-${clientId}`,
      expires_in: 3600,
    };

    this.token = response.access_token;
    this.tokenExpiry = new Date(Date.now() + response.expires_in * 1000);

    return this.token;
  }
}
