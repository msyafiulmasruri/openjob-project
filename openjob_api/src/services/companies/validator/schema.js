import Joi from 'joi';

export const createCompanySchema = Joi.object({
  name: Joi.string().max(100).required(),
  description: Joi.string().allow('', null),
  location: Joi.string().max(100).required(),
  website: Joi.string().uri().allow('', null),
});

export const updateCompanySchema = Joi.object({
  name: Joi.string().max(100),
  description: Joi.string().allow('', null),
  location: Joi.string().max(100),
  website: Joi.string().uri().allow('', null),
}).min(1);
