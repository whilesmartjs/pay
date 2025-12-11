export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: Record<string, string[]>;

  constructor(message: string, statusCode = 0, errors: Record<string, string[]> = {}) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}
