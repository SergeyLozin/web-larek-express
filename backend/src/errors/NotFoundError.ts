import BaseError from './BaseError';

export default class NotFoundError extends BaseError {
  constructor(message: string = 'Ресурс не найден') {
    super(message, 404);
  }
}
