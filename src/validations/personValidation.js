const Joi = require('joi');
const { personTypes } = require('../types');

const createPersonSchema = Joi.object({
  name: Joi.string().required().messages({
    'any.required': 'El nombre es obligatorio',
    'string.empty': 'El nombre no puede estar vacío'
  }),
  email: Joi.string().email().required().messages({
    'any.required': 'El correo es obligatorio',
    'string.email': 'El correo debe tener formato válido'
  }),

  role: Joi.string().valid(...personTypes).required().messages({
    'any.only': 'El rol debe ser "dueño" o "inquilino"',
    'any.required': 'El rol es obligatorio'
  }), 
  numberHouse: Joi.string().required().messages({
    'any.required': 'El número de casa es obligatorio'
  }),
  isVoter: Joi.boolean()
});

module.exports = { createPersonSchema };
