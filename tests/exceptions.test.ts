import { describe, it, expect } from 'vitest';
import { ApiError, AuthenticationError, ValidationError } from '../src/exceptions';

describe('ApiError', () => {
  it('creates error with message', () => {
    const error = new ApiError('Something went wrong');
    expect(error.message).toBe('Something went wrong');
    expect(error.name).toBe('ApiError');
    expect(error.statusCode).toBe(0);
    expect(error.errors).toEqual({});
  });

  it('creates error with status code and errors', () => {
    const errors = { field: ['error message'] };
    const error = new ApiError('Bad request', 400, errors);

    expect(error.message).toBe('Bad request');
    expect(error.statusCode).toBe(400);
    expect(error.errors).toEqual(errors);
  });

  it('is instance of Error', () => {
    const error = new ApiError('Test');
    expect(error).toBeInstanceOf(Error);
  });
});

describe('AuthenticationError', () => {
  it('creates error with default message', () => {
    const error = new AuthenticationError();
    expect(error.message).toBe('Authentication failed');
    expect(error.name).toBe('AuthenticationError');
    expect(error.statusCode).toBe(401);
  });

  it('creates error with custom message', () => {
    const error = new AuthenticationError('Invalid API key');
    expect(error.message).toBe('Invalid API key');
    expect(error.statusCode).toBe(401);
  });

  it('is instance of ApiError', () => {
    const error = new AuthenticationError();
    expect(error).toBeInstanceOf(ApiError);
  });
});

describe('ValidationError', () => {
  it('creates error with default message', () => {
    const error = new ValidationError();
    expect(error.message).toBe('Validation failed');
    expect(error.name).toBe('ValidationError');
    expect(error.statusCode).toBe(422);
  });

  it('creates error with custom message and errors', () => {
    const errors = { email: ['Invalid email format'] };
    const error = new ValidationError('Invalid data', errors);

    expect(error.message).toBe('Invalid data');
    expect(error.statusCode).toBe(422);
    expect(error.errors).toEqual(errors);
  });

  it('is instance of ApiError', () => {
    const error = new ValidationError();
    expect(error).toBeInstanceOf(ApiError);
  });
});
