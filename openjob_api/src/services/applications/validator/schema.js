import Joi from 'joi';

const STATUSES = ['pending', 'reviewing', 'accepted', 'rejected'];

export const createApplicationSchema = Joi.object({
  job_id:       Joi.string().required(),
  user_id:      Joi.string().allow('', null),
  status:       Joi.string().valid(...STATUSES).default('pending'),
  cover_letter: Joi.string().allow('', null),
});

export const updateApplicationSchema = Joi.object({
  status: Joi.string().valid(...STATUSES).required(),
});
