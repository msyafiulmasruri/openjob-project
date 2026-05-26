import Joi from 'joi';

const JOB_TYPES = [
  'full-time',
  'part-time',
  'contract',
  'internship',
  'remote',
];
const EXP_LEVELS = ['junior', 'mid', 'senior', 'lead', 'manager'];
const LOCATION_TYPES = ['onsite', 'remote', 'hybrid'];
const JOB_STATUSES = ['open', 'closed', 'draft'];

export const createJobSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().required(),
  company_id: Joi.string().required(),
  category_id: Joi.string().allow('', null),
  job_type: Joi.string()
    .valid(...JOB_TYPES)
    .allow(null),
  experience_level: Joi.string()
    .valid(...EXP_LEVELS)
    .allow(null),
  location_type: Joi.string()
    .valid(...LOCATION_TYPES)
    .allow(null),
  location_city: Joi.string().allow('', null),
  salary_min: Joi.number().integer().min(0).allow(null),
  salary_max: Joi.number().integer().min(0).allow(null),
  is_salary_visible: Joi.boolean().default(false),
  status: Joi.string()
    .valid(...JOB_STATUSES)
    .default('open'),
  requirements: Joi.string().allow('', null),
});

export const updateJobSchema = Joi.object({
  title: Joi.string().max(100),
  description: Joi.string(),
  company_id: Joi.string(),
  category_id: Joi.string().allow('', null),
  job_type: Joi.string()
    .valid(...JOB_TYPES)
    .allow(null),
  experience_level: Joi.string()
    .valid(...EXP_LEVELS)
    .allow(null),
  location_type: Joi.string()
    .valid(...LOCATION_TYPES)
    .allow(null),
  location_city: Joi.string().allow('', null),
  salary_min: Joi.number().integer().min(0).allow(null),
  salary_max: Joi.number().integer().min(0).allow(null),
  is_salary_visible: Joi.boolean(),
  status: Joi.string().valid(...JOB_STATUSES, 'close'),
  requirements: Joi.string().allow('', null),
}).min(1);
