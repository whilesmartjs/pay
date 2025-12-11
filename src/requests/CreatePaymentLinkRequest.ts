export type AmountType = 'fixed' | 'variable';
export type UsageType = 'single' | 'multi';

export interface CreatePaymentLinkOptions {
  name: string;
  currency: string;
  amountType: AmountType;
  usageType: UsageType;
  paymentMethods: string[];
  amount?: number;
  description?: string;
  externalId?: string;
  expiresAt?: Date;
  requireName?: boolean;
  requireEmail?: boolean;
  requirePhone?: boolean;
  redirectUrl?: string;
  webhookUrl?: string;
  metadata?: Record<string, unknown>;
}

export class CreatePaymentLinkRequest {
  readonly name: string;
  readonly currency: string;
  readonly amountType: AmountType;
  readonly usageType: UsageType;
  readonly paymentMethods: string[];
  readonly amount?: number;
  readonly description?: string;
  readonly externalId?: string;
  readonly expiresAt?: Date;
  readonly requireName?: boolean;
  readonly requireEmail?: boolean;
  readonly requirePhone?: boolean;
  readonly redirectUrl?: string;
  readonly webhookUrl?: string;
  readonly metadata?: Record<string, unknown>;

  constructor(options: CreatePaymentLinkOptions) {
    this.name = options.name;
    this.currency = options.currency;
    this.amountType = options.amountType;
    this.usageType = options.usageType;
    this.paymentMethods = options.paymentMethods;
    this.amount = options.amount;
    this.description = options.description;
    this.externalId = options.externalId;
    this.expiresAt = options.expiresAt;
    this.requireName = options.requireName;
    this.requireEmail = options.requireEmail;
    this.requirePhone = options.requirePhone;
    this.redirectUrl = options.redirectUrl;
    this.webhookUrl = options.webhookUrl;
    this.metadata = options.metadata;

    this.validate();
  }

  private validate(): void {
    if (this.amountType !== 'fixed' && this.amountType !== 'variable') {
      throw new Error("amountType must be 'fixed' or 'variable'");
    }

    if (this.usageType !== 'single' && this.usageType !== 'multi') {
      throw new Error("usageType must be 'single' or 'multi'");
    }

    if (this.amountType === 'fixed' && this.amount == null) {
      throw new Error("amount is required when amountType is 'fixed'");
    }

    if (!this.paymentMethods || this.paymentMethods.length === 0) {
      throw new Error('paymentMethods cannot be empty');
    }

    if (this.currency.length !== 3) {
      throw new Error('currency must be a 3-letter code');
    }
  }

  toObject(): Record<string, unknown> {
    const data: Record<string, unknown> = {
      name: this.name,
      currency: this.currency,
      amount_type: this.amountType,
      usage_type: this.usageType,
      payment_methods: this.paymentMethods,
    };

    if (this.amount != null) data.amount = this.amount;
    if (this.description != null) data.description = this.description;
    if (this.externalId != null) data.external_id = this.externalId;
    if (this.expiresAt != null) {
      data.expires_at = this.formatDate(this.expiresAt);
    }
    if (this.requireName != null) data.require_name = this.requireName;
    if (this.requireEmail != null) data.require_email = this.requireEmail;
    if (this.requirePhone != null) data.require_phone = this.requirePhone;
    if (this.redirectUrl != null) data.redirect_url = this.redirectUrl;
    if (this.webhookUrl != null) data.webhook_url = this.webhookUrl;
    if (this.metadata != null) data.metadata = this.metadata;

    return data;
  }

  private formatDate(date: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    );
  }
}
