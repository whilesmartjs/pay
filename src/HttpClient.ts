import { ApiError, AuthenticationError, ValidationError } from './exceptions';

export interface HttpClientConfig {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
  timeout?: number;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

export class HttpClient {
  private readonly baseUrl: string;
  private readonly clientId: string;
  private readonly clientSecret: string;
  private readonly timeout: number;

  constructor(config: HttpClientConfig) {
    this.baseUrl = config.baseUrl;
    this.clientId = config.clientId;
    this.clientSecret = config.clientSecret;
    this.timeout = config.timeout ?? 30000;
  }

  async get<T = unknown>(endpoint: string, query: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    Object.entries(query).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    return this.request<T>('GET', url.toString());
  }

  async post<T = unknown>(endpoint: string, data: Record<string, unknown> = {}): Promise<T> {
    return this.request<T>('POST', `${this.baseUrl}${endpoint}`, data);
  }

  async put<T = unknown>(endpoint: string, data: Record<string, unknown> = {}): Promise<T> {
    return this.request<T>('PUT', `${this.baseUrl}${endpoint}`, data);
  }

  async delete<T = unknown>(endpoint: string): Promise<T> {
    return this.request<T>('DELETE', `${this.baseUrl}${endpoint}`);
  }

  private async request<T>(
    method: string,
    url: string,
    data?: Record<string, unknown>
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-Client-ID': this.clientId,
          'X-Client-Secret': this.clientSecret,
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        await this.handleErrorResponse(response);
      }

      const text = await response.text();
      return text ? JSON.parse(text) : ({} as T);
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiError('Request timeout', 0);
      }

      throw new ApiError(
        error instanceof Error ? error.message : 'An unexpected error occurred',
        0
      );
    }
  }

  private async handleErrorResponse(response: Response): Promise<never> {
    let body: ApiErrorResponse = {};

    try {
      body = (await response.json()) as ApiErrorResponse;
    } catch {
      // Response body is not JSON
    }

    const message = body.message ?? response.statusText;
    const errors = body.errors ?? {};

    if (response.status === 401) {
      throw new AuthenticationError(message, errors);
    }

    if (response.status === 422) {
      throw new ValidationError(message, errors);
    }

    throw new ApiError(message, response.status, errors);
  }
}
