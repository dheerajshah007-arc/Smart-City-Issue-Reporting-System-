import Joi from 'joi';

export const createComplaintSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  dept_id: Joi.number().integer().required(),
  category: Joi.string().required(),
  description: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  address: Joi.string().optional(),
  image: Joi.string().optional()
});

export const updateComplaintStatusSchema = Joi.object({
  status: Joi.string()
    .valid('Pending', 'In Progress', 'Resolved')
    .required(),
  updated_by: Joi.number().integer().required()
});
