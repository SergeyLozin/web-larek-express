import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import { Product } from '../models/Product';
import BadRequestError from '../errors/BadRequestError';

const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { body } = req;
    const requiredFields = ['payment', 'email', 'phone', 'address', 'total', 'items'];
    const missingFields = requiredFields.filter(
      (field) => body[field] === undefined || body[field] === null,
    );

    if (missingFields.length > 0) {
      next(new BadRequestError(`Отсутствуют поля: ${missingFields.join(', ')}`));
      return;
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      next(new BadRequestError('items должен быть непустым массивом'));
      return;
    }

    if (!['card', 'online'].includes(body.payment)) {
      next(new BadRequestError('payment должен быть "card" или "online"'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      next(new BadRequestError('Некорректный формат email'));
      return;
    }

    const products = await Product.find({
      _id: { $in: body.items },
    });

    if (products.length !== body.items.length) {
      const foundIds = products.map((p) => p._id.toString());
      const missingIds = body.items.filter((id: string) => !foundIds.includes(id));
      next(new BadRequestError(`Товары не найдены: ${missingIds.join(', ')}`));
      return;
    }

    const nonSellableProducts = products.filter((p) => p.price === null);
    if (nonSellableProducts.length > 0) {
      const titles = nonSellableProducts.map((p) => p.title).join(', ');
      next(new BadRequestError(`Товары не продаются: ${titles}`));
      return;
    }

    const calculatedTotal = products.reduce(
      (sum, product) => sum + (product.price || 0),
      0,
    );

    if (calculatedTotal !== body.total) {
      next(new BadRequestError(
        `Общая сумма не совпадает. Ожидалось: ${calculatedTotal}, получено: ${body.total}`,
      ));
      return;
    }

    const orderId = faker.string.uuid();

    res.json({
      id: orderId,
      total: body.total,
    });
  } catch (error) {
    next(error);
  }
};

export default createOrder;
