const Joi = require('joi');

const statusEnum = ['pending', 'in-progress', 'completed'];
const priorityEnum = ['low', 'medium', 'high'];

const createTaskSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().max(500).allow('', null),
  status: Joi.string().valid(...statusEnum).default('pending'),
  priority: Joi.string().valid(...priorityEnum).default('medium'),
  dueDate: Joi.date().iso().allow(null),
  tags: Joi.array().items(Joi.string().max(50)).default([])
});

const updateTaskSchema = Joi.object({
  title: Joi.string().max(100),
  description: Joi.string().max(500).allow('', null),
  status: Joi.string().valid(...statusEnum),
  priority: Joi.string().valid(...priorityEnum),
  dueDate: Joi.date().iso().allow(null),
  tags: Joi.array().items(Joi.string().max(50))
}).min(1); // at least one field for PATCH

module.exports = {
  createTaskSchema,
  updateTaskSchema
};
