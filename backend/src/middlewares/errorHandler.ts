import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';
import BaseError from '../errors/BaseError';
import { logger } from '../utils/logger';

const errorHandler = (
  err: Error | BaseError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Обработка ошибок celebrate
  if (isCelebrateError(err)) {
    const errorBody: any = err.details.get('body');
    const errorParams: any = err.details.get('params');
    const errorQuery: any = err.details.get('query');

    let message = 'Ошибка валидации';

    if (errorBody) {
      message = errorBody.details[0].message;
    } else if (errorParams) {
      message = errorParams.details[0].message;
    } else if (errorQuery) {
      message = errorQuery.details[0].message;
    }

    logger.warn(`❌ 400 - Celebrate validation error: ${message}`);
    res.status(400).json({ message });
    return;
  }

  // Если ошибка - экземпляр BaseError
  if (err instanceof BaseError) {
    logger.warn(`❌ ${err.statusCode} - ${err.message}`);
    res.status(err.statusCode).json({
      message: err.message,
    });
    return;
  }

  // Ошибка валидации Mongoose
  if (err.name === 'ValidationError') {
    const messages = Object.values((err as any).errors).map((e: any) => e.message);
    logger.warn(`❌ 400 - ValidationError: ${messages.join(', ')}`);
    res.status(400).json({
      message: messages.join(', '),
    });
    return;
  }

  // Ошибка дубликата (E11000)
  if (err.message && err.message.includes('E11000')) {
    logger.warn(`❌ 409 - Duplicate key error: ${err.message}`);
    res.status(409).json({
      message: 'Товар с таким названием уже существует',
    });
    return;
  }

  // Неизвестная ошибка
  logger.error('❌ 500 - Unexpected error:', err);
  res.status(500).json({
    message: 'Внутренняя ошибка сервера',
  });
};

export default errorHandler;
