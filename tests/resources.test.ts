import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HttpClient } from '../src/HttpClient';
import { PaymentLinkResource } from '../src/resources/PaymentLinkResource';
import { SubscriptionResource } from '../src/resources/SubscriptionResource';
import { CreatePaymentLinkRequest } from '../src/requests/CreatePaymentLinkRequest';

describe('PaymentLinkResource', () => {
  let httpClient: HttpClient;
  let resource: PaymentLinkResource;

  beforeEach(() => {
    httpClient = {
      get: vi.fn().mockResolvedValue({ data: {} }),
      post: vi.fn().mockResolvedValue({ data: {} }),
      put: vi.fn().mockResolvedValue({ data: {} }),
      delete: vi.fn().mockResolvedValue({ data: {} }),
    } as unknown as HttpClient;
    resource = new PaymentLinkResource(httpClient);
  });

  it('lists payment links', async () => {
    await resource.list({ page: '1' });
    expect(httpClient.get).toHaveBeenCalledWith('/links', { page: '1' });
  });

  it('gets payment link by id', async () => {
    await resource.get(123);
    expect(httpClient.get).toHaveBeenCalledWith('/links/123');
  });

  it('gets payment link by slug', async () => {
    await resource.get('my-link');
    expect(httpClient.get).toHaveBeenCalledWith('/links/my-link');
  });

  it('creates payment link with object', async () => {
    const data = { name: 'Test', currency: 'NGN' };
    await resource.create(data);
    expect(httpClient.post).toHaveBeenCalledWith('/links', data);
  });

  it('creates payment link with request class', async () => {
    const request = new CreatePaymentLinkRequest({
      name: 'Test',
      currency: 'NGN',
      amountType: 'fixed',
      usageType: 'single',
      paymentMethods: ['card'],
      amount: 1000,
    });
    await resource.create(request);
    expect(httpClient.post).toHaveBeenCalledWith('/links', request.toObject());
  });

  it('updates payment link by id', async () => {
    await resource.update(123, { name: 'Updated' });
    expect(httpClient.put).toHaveBeenCalledWith('/links/123', { name: 'Updated' });
  });

  it('updates payment link by slug', async () => {
    await resource.update('my-link', { name: 'Updated' });
    expect(httpClient.put).toHaveBeenCalledWith('/links/my-link', { name: 'Updated' });
  });

  it('deletes payment link by id', async () => {
    await resource.delete(123);
    expect(httpClient.delete).toHaveBeenCalledWith('/links/123');
  });

  it('deletes payment link by slug', async () => {
    await resource.delete('my-link');
    expect(httpClient.delete).toHaveBeenCalledWith('/links/my-link');
  });

  it('gets analytics by id', async () => {
    await resource.analytics(123);
    expect(httpClient.get).toHaveBeenCalledWith('/links/123/analytics');
  });

  it('gets analytics by slug', async () => {
    await resource.analytics('my-link');
    expect(httpClient.get).toHaveBeenCalledWith('/links/my-link/analytics');
  });
});

describe('SubscriptionResource', () => {
  let httpClient: HttpClient;
  let resource: SubscriptionResource;

  beforeEach(() => {
    httpClient = {
      get: vi.fn().mockResolvedValue({ data: {} }),
      post: vi.fn().mockResolvedValue({ data: {} }),
      put: vi.fn().mockResolvedValue({ data: {} }),
      delete: vi.fn().mockResolvedValue({ data: {} }),
    } as unknown as HttpClient;
    resource = new SubscriptionResource(httpClient);
  });

  it('lists subscriptions', async () => {
    await resource.list({ page: '1' });
    expect(httpClient.get).toHaveBeenCalledWith('/subscriptions', { page: '1' });
  });

  it('gets subscription', async () => {
    await resource.get('sub-123');
    expect(httpClient.get).toHaveBeenCalledWith('/subscriptions/sub-123');
  });

  it('creates subscription', async () => {
    const data = { name: 'Monthly', amount: 1000 };
    await resource.create(data);
    expect(httpClient.post).toHaveBeenCalledWith('/subscriptions', data);
  });

  it('updates subscription', async () => {
    await resource.update('sub-123', { amount: 2000 });
    expect(httpClient.put).toHaveBeenCalledWith('/subscriptions/sub-123', { amount: 2000 });
  });

  it('cancels subscription', async () => {
    await resource.cancel('sub-123');
    expect(httpClient.delete).toHaveBeenCalledWith('/subscriptions/sub-123');
  });

  it('pauses subscription', async () => {
    await resource.pause('sub-123');
    expect(httpClient.post).toHaveBeenCalledWith('/subscriptions/sub-123/pause');
  });

  it('resumes subscription', async () => {
    await resource.resume('sub-123');
    expect(httpClient.post).toHaveBeenCalledWith('/subscriptions/sub-123/resume');
  });
});
