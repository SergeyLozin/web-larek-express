import { Router } from 'express';
import createOrder from '../controllers/orderController';
import createOrderSchema from '../validation/orderValidation';

const router = Router();

router.post('/', createOrderSchema, createOrder);

export default router;
