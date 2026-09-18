import Joi from 'joi';

export const createDepartmentSchema = Joi.object({
  name: Joi.string().valid('Water', 'Electricity', 'Waste').required()
});

export const updateDepartmentSchema = Joi.object({
  name: Joi.string().valid('Water', 'Electricity', 'Waste').required()
});
