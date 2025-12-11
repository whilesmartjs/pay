import { HttpClient } from './HttpClient';
import { PaymentLinkResource } from './resources/PaymentLinkResource';
import { SubscriptionResource } from './resources/SubscriptionResource';

export interface WhilesmartPayConfig {
  clientId: string;
  clientSecret: string;
  baseUrl?: string;
}

const DEFAULT_BASE_URL = 'https://payapi.whilesmart.com';
const API_VERSION = 'api/v1';

export class WhilesmartPay {
  public readonly paymentLinks: PaymentLinkResource;
  public readonly subscriptions: SubscriptionResource;
  private readonly httpClient: HttpClient;

  constructor(config: WhilesmartPayConfig) {
    if (!config.clientId) {
      throw new Error('clientId is required');
    }

    if (!config.clientSecret) {
      throw new Error('clientSecret is required');
    }

    const baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;

    this.httpClient = new HttpClient({
      baseUrl: `${baseUrl}/${API_VERSION}`,
      clientId: config.clientId,
      clientSecret: config.clientSecret,
    });

    this.paymentLinks = new PaymentLinkResource(this.httpClient);
    this.subscriptions = new SubscriptionResource(this.httpClient);
  }

  getHttpClient(): HttpClient {
    return this.httpClient;
  }
}
