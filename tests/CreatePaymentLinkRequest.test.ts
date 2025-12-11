import { describe, it, expect } from 'vitest';
import { CreatePaymentLinkRequest } from '../src/requests/CreatePaymentLinkRequest';

describe('CreatePaymentLinkRequest', () => {
  const validOptions = {
    name: 'Test Link',
    currency: 'NGN',
    amountType: 'fixed' as const,
    usageType: 'single' as const,
    paymentMethods: ['card'],
    amount: 1000,
  };

  it('creates instance with valid options', () => {
    const request = new CreatePaymentLinkRequest(validOptions);
    expect(request.name).toBe('Test Link');
    expect(request.currency).toBe('NGN');
    expect(request.amountType).toBe('fixed');
    expect(request.usageType).toBe('single');
    expect(request.amount).toBe(1000);
  });

  it('throws error for invalid amount type', () => {
    expect(
      () =>
        new CreatePaymentLinkRequest({
          ...validOptions,
          amountType: 'invalid' as any,
        })
    ).toThrow("amountType must be 'fixed' or 'variable'");
  });

  it('throws error for invalid usage type', () => {
    expect(
      () =>
        new CreatePaymentLinkRequest({
          ...validOptions,
          usageType: 'invalid' as any,
        })
    ).toThrow("usageType must be 'single' or 'multi'");
  });

  it('throws error when fixed amount type has no amount', () => {
    expect(
      () =>
        new CreatePaymentLinkRequest({
          ...validOptions,
          amount: undefined,
        })
    ).toThrow("amount is required when amountType is 'fixed'");
  });

  it('allows variable amount type without amount', () => {
    const request = new CreatePaymentLinkRequest({
      ...validOptions,
      amountType: 'variable',
      amount: undefined,
    });
    expect(request.amountType).toBe('variable');
  });

  it('throws error for empty payment methods', () => {
    expect(
      () =>
        new CreatePaymentLinkRequest({
          ...validOptions,
          paymentMethods: [],
        })
    ).toThrow('paymentMethods cannot be empty');
  });

  it('throws error for invalid currency length', () => {
    expect(
      () =>
        new CreatePaymentLinkRequest({
          ...validOptions,
          currency: 'NG',
        })
    ).toThrow('currency must be a 3-letter code');
  });

  it('converts to object with snake_case keys', () => {
    const request = new CreatePaymentLinkRequest({
      ...validOptions,
      externalId: 'ext-123',
      requireEmail: true,
      redirectUrl: 'https://example.com',
    });

    const obj = request.toObject();

    expect(obj.name).toBe('Test Link');
    expect(obj.currency).toBe('NGN');
    expect(obj.amount_type).toBe('fixed');
    expect(obj.usage_type).toBe('single');
    expect(obj.payment_methods).toEqual(['card']);
    expect(obj.amount).toBe(1000);
    expect(obj.external_id).toBe('ext-123');
    expect(obj.require_email).toBe(true);
    expect(obj.redirect_url).toBe('https://example.com');
  });

  it('formats date correctly in toObject', () => {
    const date = new Date('2025-12-31T23:59:59');
    const request = new CreatePaymentLinkRequest({
      ...validOptions,
      expiresAt: date,
    });

    const obj = request.toObject();
    expect(obj.expires_at).toBe('2025-12-31 23:59:59');
  });

  it('excludes undefined optional fields from toObject', () => {
    const request = new CreatePaymentLinkRequest(validOptions);
    const obj = request.toObject();

    expect(obj).not.toHaveProperty('description');
    expect(obj).not.toHaveProperty('external_id');
    expect(obj).not.toHaveProperty('expires_at');
    expect(obj).not.toHaveProperty('require_name');
  });
});
