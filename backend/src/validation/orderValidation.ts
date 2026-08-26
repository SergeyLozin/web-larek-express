import { Joi, celebrate, Segments } from 'celebrate';

const createOrderSchema = celebrate({
  [Segments.BODY]: Joi.object().keys({
    payment: Joi.string()
      .valid('card', 'online')
      .required()
      .messages({
        'string.base': 'Поле "payment" должно быть строкой',
        'any.only': 'Поле "payment" должно быть "card" или "online"',
        'any.required': 'Поле "payment" обязательно для заполнения',
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Некорректный формат email',
        'string.empty': 'Поле "email" не может быть пустым',
        'any.required': 'Поле "email" обязательно для заполнения',
      }),
    phone: Joi.string()
      .required()
      .messages({
        'string.empty': 'Поле "phone" не может быть пустым',
        'any.required': 'Поле "phone" обязательно для заполнения',
      }),
    address: Joi.string()
      .required()
      .messages({
        'string.empty': 'Поле "address" не может быть пустым',
        'any.required': 'Поле "address" обязательно для заполнения',
      }),
    total: Joi.number()
      .positive()
      .required()
      .messages({
        'number.base': 'Поле "total" должно быть числом',
        'number.positive': 'Поле "total" должно быть положительным числом',
        'any.required': 'Поле "total" обязательно для заполнения',
      }),
    items: Joi.array()
      .items(Joi.string().length(24).hex())
      .min(1)
      .required()
      .messages({
        'array.base': 'Поле "items" должно быть массивом',
        'array.min': 'Массив "items" должен содержать хотя бы один товар',
        'string.length': 'Каждый ID должен быть 24-символьной hex-строкой',
        'string.hex': 'Каждый ID должен быть hex-строкой',
        'any.required': 'Поле "items" обязательно для заполнения',
      }),
  }),
});

export default createOrderSchema;
