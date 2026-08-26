import { Router } from 'express';
import { getProducts, createProduct, getProductById } from '../controllers/productController';
import createProductSchema, { getProductByIdSchema } from '../validation/productValidation';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductByIdSchema, getProductById);
router.post('/', createProductSchema, createProduct);

export default router;
