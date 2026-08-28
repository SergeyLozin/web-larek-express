import BaseError from './BaseError';

export default class BadRequestError extends BaseError {
  constructor(message: string = 'Некорректные данные') {
    super(message, 400);
  }
}
