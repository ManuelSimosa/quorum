const Joi = require('joi');

const createHouseSchema = Joi.object({
  numberHouse: Joi.string().required().messages({
    'any.required': 'El número de la casa es obligatorio',
    'string.empty': 'El número de la casa no puede estar vacío'
  }),
  description: Joi.string().optional().allow('').messages({
    'string.base': 'La descripción debe ser una cadena'
  })
});

module.exports = { createHouseSchema };
