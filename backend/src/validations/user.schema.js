import Joi from 'joi';

export const createUserSchema=Joi.object({
    name:Joi.string().min(2).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required(),
    role:Joi.string().valid('admin','citizen','department').required()
});

export const updateUserSchema=Joi.object({
    name: Joi.string().min(2).optional(),
  email: Joi.string().email().optional(),
  password: Joi.string().min(6).optional(),
  role: Joi.string().valid('admin', 'citizen', 'department').optional()
});