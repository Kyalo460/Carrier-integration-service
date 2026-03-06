import axios, { AxiosInstance } from "axios";

export class HttpClient {
  private client: AxiosInstance;

  constructor(baseURL?: string) {
    this.client = axios.create({
      baseURL,
      timeout: 5000,
    });
  }

  async post<T>(
    url: string,
    body: unknown,
    headers: Record<string, string> = {},
  ): Promise<T> {
    const response = await this.client.post(url, body, {
      headers,
    });

    return response.data;
  }
}
