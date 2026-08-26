import { Request, Response, NextFunction } from 'express';
import NotFoundError from '../errors/NotFoundError';

const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  next(new NotFoundError(`Маршрут ${req.method} ${req.url} не найден`));
};

export default notFoundHandler;
