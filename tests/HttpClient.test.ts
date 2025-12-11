import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { HttpClient } from '../src/HttpClient';
import { ApiError, AuthenticationError, ValidationError } from '../src/exceptions';

describe('HttpClient', () => {
  const config = {
    baseUrl: 'https://api.example.com',
    clientId: 'test-client',
    clientSecret: 'test-secret',
  };

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends GET request with auth headers', async () => {
    const mockResponse = { data: 'test' };
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(JSON.stringify(mockResponse)),
    } as Response);

    const client = new HttpClient(config);
    const result = await client.get('/test');

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/test',
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          'X-Client-ID': 'test-client',
          'X-Client-Secret': 'test-secret',
        }),
      })
    );
    expect(result).toEqual(mockResponse);
  });

  it('sends GET request with query params', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('{}'),
    } as Response);

    const client = new HttpClient(config);
    await client.get('/test', { page: '1', limit: '10' });

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/test?page=1&limit=10',
      expect.any(Object)
    );
  });

  it('sends POST request with JSON body', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('{}'),
    } as Response);

    const client = new HttpClient(config);
    await client.post('/test', { name: 'Test' });

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/test',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ name: 'Test' }),
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    );
  });

  it('sends PUT request', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('{}'),
    } as Response);

    const client = new HttpClient(config);
    await client.put('/test/1', { name: 'Updated' });

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/test/1',
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify({ name: 'Updated' }),
      })
    );
  });

  it('sends DELETE request', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('{}'),
    } as Response);

    const client = new HttpClient(config);
    await client.delete('/test/1');

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/test/1',
      expect.objectContaining({
        method: 'DELETE',
      })
    );
  });

  it('throws AuthenticationError on 401', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      json: () => Promise.resolve({ message: 'Invalid credentials' }),
    } as Response);

    const client = new HttpClient(config);

    await expect(client.get('/test')).rejects.toThrow(AuthenticationError);
  });

  it('throws ValidationError on 422', async () => {
    const validationErrors = { email: ['Invalid email'] };
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 422,
      statusText: 'Unprocessable Entity',
      json: () =>
        Promise.resolve({
          message: 'Validation failed',
          errors: validationErrors,
        }),
    } as Response);

    const client = new HttpClient(config);

    try {
      await client.get('/test');
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError);
      expect((error as ValidationError).errors).toEqual(validationErrors);
    }
  });

  it('throws ApiError on other errors', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: () => Promise.resolve({ message: 'Server error' }),
    } as Response);

    const client = new HttpClient(config);

    try {
      await client.get('/test');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).statusCode).toBe(500);
    }
  });

  it('handles empty response body', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(''),
    } as Response);

    const client = new HttpClient(config);
    const result = await client.delete('/test/1');

    expect(result).toEqual({});
  });

  it('handles non-JSON error response', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: () => Promise.reject(new Error('Invalid JSON')),
    } as Response);

    const client = new HttpClient(config);

    try {
      await client.get('/test');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).message).toBe('Internal Server Error');
    }
  });
});
