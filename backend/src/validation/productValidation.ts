import { Joi, celebrate, Segments } from 'celebrate';

const createProductSchema = celebrate({
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string()
      .min(2)
      .max(30)
      .required()
      .messages({
        'string.empty': 'Поле "title" не может быть пустым',
        'string.min': 'Минимальная длина "title" - 2 символа',
        'string.max': 'Максимальная длина "title" - 30 символов',
        'any.required': 'Поле "title" обязательно для заполнения',
      }),
    image: Joi.object()
      .keys({
        fileName: Joi.string().required().messages({
          'string.empty': 'Поле "image.fileName" не может быть пустым',
          'any.required': 'Поле "image.fileName" обязательно для заполнения',
        }),
        originalName: Joi.string().required().messages({
          'string.empty': 'Поле "image.originalName" не может быть пустым',
          'any.required': 'Поле "image.originalName" обязательно для заполнения',
        }),
      })
      .required()
      .messages({
        'object.base': 'Поле "image" должно быть объектом',
        'any.required': 'Поле "image" обязательно для заполнения',
      }),
    category: Joi.string()
      .required()
      .messages({
        'string.empty': 'Поле "category" не может быть пустым',
        'any.required': 'Поле "category" обязательно для заполнения',
      }),
    description: Joi.string().optional().allow(''),
    price: Joi.number().allow(null).optional().default(null),
  }),
});

const getProductByIdSchema = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().length(24).hex().required()
      .messages({
        'string.length': 'ID должен быть 24-символьной hex-строкой',
        'string.hex': 'ID должен быть hex-строкой',
        'any.required': 'ID обязателен',
      }),
  }),
});

export default createProductSchema;
export { getProductByIdSchema };
