const Joi = require('joi');

const validateSchema = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errorMessages,
    });
  }
  next();
};

// Auth Validations
const registerSchema = Joi.object({
  name: Joi.string().required().min(2),
  email: Joi.string().email().required(),
  password: Joi.string().required().min(6),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// Product Validations
const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().required().min(0),
  category: Joi.string().valid('Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Gaming Components', 'Other').required(),
  brand: Joi.string().allow('', null),
  stock: Joi.number().required().min(0),
  images: Joi.array().items(Joi.object({
    public_id: Joi.string().required(),
    url: Joi.string().required(),
  })).min(1),
  model3D: Joi.object({
    public_id: Joi.string().allow('', null),
    url: Joi.string().allow('', null),
  }).allow(null),
});

// Order Validations
const orderSchema = Joi.object({
  orderItems: Joi.array().items(Joi.object({
    product: Joi.string().required(),
    name: Joi.string().required(),
    qty: Joi.number().required().min(1),
    image: Joi.string().required(),
    price: Joi.number().required(),
  })).min(1).required(),
  shippingAddress: Joi.object({
    address: Joi.string().required(),
    city: Joi.string().required(),
    postalCode: Joi.string().required(),
    country: Joi.string().required(),
  }).required(),
  paymentMethod: Joi.string().required(),
  itemsPrice: Joi.number().required(),
  taxPrice: Joi.number().required(),
  shippingPrice: Joi.number().required(),
  totalPrice: Joi.number().required(),
});

module.exports = {
  validateSchema,
  registerSchema,
  loginSchema,
  productSchema,
  orderSchema,
};
