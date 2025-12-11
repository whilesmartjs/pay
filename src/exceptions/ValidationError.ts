import { ApiError } from './ApiError';

export class ValidationError extends ApiError {
  constructor(message = 'Validation failed', errors: Record<string, string[]> = {}) {
    super(message, 422, errors);
    this.name = 'ValidationError';
  }
}
