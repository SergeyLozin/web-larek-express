import { Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';
import BadRequestError from '../errors/BadRequestError';
import ConflictError from '../errors/ConflictError';
import NotFoundError from '../errors/NotFoundError';

export const getProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const products = await Product.find();
    res.json({
      items: products,
      total: products.length,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { body } = req;
    const requiredFields = ['title', 'image', 'category'];
    const missingFields: string[] = [];

    requiredFields.forEach((field) => {
      if (!body[field]) {
        missingFields.push(field);
      }
    });

    if (missingFields.length > 0) {
      next(new BadRequestError(`Отсутствуют поля: ${missingFields.join(', ')}`));
      return;
    }

    if (!body.image?.fileName || !body.image?.originalName) {
      next(new BadRequestError('image должен содержать fileName и originalName'));
      return;
    }

    const product = new Product(body);
    await product.save();

    res.status(201).json(product);
  } catch (error: any) {
    if (error.code === 11000) {
      next(new ConflictError('Товар с таким названием уже существует'));
      return;
    }
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      next(new NotFoundError('Товар не найден'));
      return;
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};
