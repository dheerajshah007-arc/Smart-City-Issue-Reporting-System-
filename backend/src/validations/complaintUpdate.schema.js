import Joi from 'joi';

export const createComplaintUpdateSchema = Joi.object({
  complaint_id: Joi.number().integer().required(),
  updated_by: Joi.number().integer().required(),
  old_status: Joi.string().optional(),
  new_status: Joi.string().required()
});
