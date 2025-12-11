import { HttpClient } from '../HttpClient';
import { CreatePaymentLinkRequest } from '../requests';

export interface PaymentLink {
  id: number;
  slug: string;
  name: string;
  description?: string;
  currency: string;
  amount?: number;
  amount_type: string;
  usage_type: string;
  payment_methods: string[];
  url: string;
  created_at: string;
  updated_at: string;
  [key: string]: unknown;
}

export interface PaymentLinkListResponse {
  data: PaymentLink[];
  [key: string]: unknown;
}

export interface PaymentLinkResponse {
  data: PaymentLink;
  [key: string]: unknown;
}

export interface PaymentLinkAnalytics {
  [key: string]: unknown;
}

export class PaymentLinkResource {
  constructor(private readonly httpClient: HttpClient) {}

  async list(params: Record<string, string> = {}): Promise<PaymentLinkListResponse> {
    return this.httpClient.get<PaymentLinkListResponse>('/links', params);
  }

  async get(identifier: string | number): Promise<PaymentLinkResponse> {
    if (typeof identifier === 'number') {
      return this.getById(identifier);
    }
    return this.getBySlug(identifier);
  }

  async getById(id: number): Promise<PaymentLinkResponse> {
    return this.httpClient.get<PaymentLinkResponse>(`/links/${id}`);
  }

  async getBySlug(slug: string): Promise<PaymentLinkResponse> {
    return this.httpClient.get<PaymentLinkResponse>(`/links/${slug}`);
  }

  async create(
    data: CreatePaymentLinkRequest | Record<string, unknown>
  ): Promise<PaymentLinkResponse> {
    const payload = data instanceof CreatePaymentLinkRequest ? data.toObject() : data;
    return this.httpClient.post<PaymentLinkResponse>('/links', payload);
  }

  async update(
    identifier: string | number,
    data: Record<string, unknown>
  ): Promise<PaymentLinkResponse> {
    if (typeof identifier === 'number') {
      return this.updateById(identifier, data);
    }
    return this.updateBySlug(identifier, data);
  }

  async updateById(id: number, data: Record<string, unknown>): Promise<PaymentLinkResponse> {
    return this.httpClient.put<PaymentLinkResponse>(`/links/${id}`, data);
  }

  async updateBySlug(slug: string, data: Record<string, unknown>): Promise<PaymentLinkResponse> {
    return this.httpClient.put<PaymentLinkResponse>(`/links/${slug}`, data);
  }

  async delete(identifier: string | number): Promise<PaymentLinkResponse> {
    if (typeof identifier === 'number') {
      return this.deleteById(identifier);
    }
    return this.deleteBySlug(identifier);
  }

  async deleteById(id: number): Promise<PaymentLinkResponse> {
    return this.httpClient.delete<PaymentLinkResponse>(`/links/${id}`);
  }

  async deleteBySlug(slug: string): Promise<PaymentLinkResponse> {
    return this.httpClient.delete<PaymentLinkResponse>(`/links/${slug}`);
  }

  async analytics(identifier: string | number): Promise<PaymentLinkAnalytics> {
    if (typeof identifier === 'number') {
      return this.analyticsById(identifier);
    }
    return this.analyticsBySlug(identifier);
  }

  async analyticsById(id: number): Promise<PaymentLinkAnalytics> {
    return this.httpClient.get<PaymentLinkAnalytics>(`/links/${id}/analytics`);
  }

  async analyticsBySlug(slug: string): Promise<PaymentLinkAnalytics> {
    return this.httpClient.get<PaymentLinkAnalytics>(`/links/${slug}/analytics`);
  }
}
