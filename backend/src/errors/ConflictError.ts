import BaseError from './BaseError';

export default class ConflictError extends BaseError {
  constructor(message: string = 'Конфликт данных') {
    super(message, 409);
  }
}
