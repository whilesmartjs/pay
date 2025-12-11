import { describe, it, expect } from 'vitest';
import { WhilesmartPay } from '../src/WhilesmartPay';
import { PaymentLinkResource } from '../src/resources/PaymentLinkResource';
import { SubscriptionResource } from '../src/resources/SubscriptionResource';

describe('WhilesmartPay', () => {
  it('throws exception without credentials', () => {
    expect(() => new WhilesmartPay({} as any)).toThrow('clientId is required');
  });

  it('throws exception without client id', () => {
    expect(
      () => new WhilesmartPay({ clientSecret: 'secret' } as any)
    ).toThrow('clientId is required');
  });

  it('throws exception without client secret', () => {
    expect(
      () => new WhilesmartPay({ clientId: 'id' } as any)
    ).toThrow('clientSecret is required');
  });

  it('creates instance with valid credentials', () => {
    const pay = new WhilesmartPay({
      clientId: 'test-client-id',
      clientSecret: 'test-client-secret',
    });

    expect(pay).toBeInstanceOf(WhilesmartPay);
    expect(pay.paymentLinks).toBeInstanceOf(PaymentLinkResource);
    expect(pay.subscriptions).toBeInstanceOf(SubscriptionResource);
  });

  it('accepts custom base url', () => {
    const pay = new WhilesmartPay({
      clientId: 'test-client-id',
      clientSecret: 'test-client-secret',
      baseUrl: 'https://custom.api.com',
    });

    expect(pay).toBeInstanceOf(WhilesmartPay);
  });

  it('exposes http client', () => {
    const pay = new WhilesmartPay({
      clientId: 'test-client-id',
      clientSecret: 'test-client-secret',
    });

    expect(pay.getHttpClient()).toBeDefined();
  });
});
