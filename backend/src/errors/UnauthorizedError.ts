import BaseError from './BaseError';

export default class UnauthorizedError extends BaseError {
  constructor(message: string = 'Не авторизован') {
    super(message, 401);
  }
}
