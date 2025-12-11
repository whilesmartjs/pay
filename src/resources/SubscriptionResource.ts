import { HttpClient } from '../HttpClient';

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  currency: string;
  interval: string;
  status: string;
  created_at: string;
  updated_at: string;
  [key: string]: unknown;
}

export interface SubscriptionListResponse {
  data: Subscription[];
  [key: string]: unknown;
}

export interface SubscriptionResponse {
  data: Subscription;
  [key: string]: unknown;
}

export class SubscriptionResource {
  constructor(private readonly httpClient: HttpClient) {}

  async list(params: Record<string, string> = {}): Promise<SubscriptionListResponse> {
    return this.httpClient.get<SubscriptionListResponse>('/subscriptions', params);
  }

  async get(id: string): Promise<SubscriptionResponse> {
    return this.httpClient.get<SubscriptionResponse>(`/subscriptions/${id}`);
  }

  async create(data: Record<string, unknown>): Promise<SubscriptionResponse> {
    return this.httpClient.post<SubscriptionResponse>('/subscriptions', data);
  }

  async update(id: string, data: Record<string, unknown>): Promise<SubscriptionResponse> {
    return this.httpClient.put<SubscriptionResponse>(`/subscriptions/${id}`, data);
  }

  async cancel(id: string): Promise<SubscriptionResponse> {
    return this.httpClient.delete<SubscriptionResponse>(`/subscriptions/${id}`);
  }

  async pause(id: string): Promise<SubscriptionResponse> {
    return this.httpClient.post<SubscriptionResponse>(`/subscriptions/${id}/pause`);
  }

  async resume(id: string): Promise<SubscriptionResponse> {
    return this.httpClient.post<SubscriptionResponse>(`/subscriptions/${id}/resume`);
  }
}
