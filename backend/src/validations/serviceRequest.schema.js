import Joi from 'joi';

export const createServiceRequestSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  dept_id: Joi.number().integer().required(),
  request_type: Joi.string().required(),
  details: Joi.string().optional(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  address: Joi.string().optional()
});

export const updateServiceRequestStatusSchema = Joi.object({
  status: Joi.string()
    .valid('Pending', 'Approved', 'Completed')
    .required()
});
