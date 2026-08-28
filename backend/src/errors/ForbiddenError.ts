import BaseError from './BaseError';

export default class ForbiddenError extends BaseError {
  constructor(message: string = 'Доступ запрещен') {
    super(message, 403);
  }
}
