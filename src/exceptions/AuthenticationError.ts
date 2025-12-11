import { ApiError } from './ApiError';

export class AuthenticationError extends ApiError {
  constructor(message = 'Authentication failed', errors: Record<string, string[]> = {}) {
    super(message, 401, errors);
    this.name = 'AuthenticationError';
  }
}
