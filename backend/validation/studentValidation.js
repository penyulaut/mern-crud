const Joi = require("joi");

//createValidation
const createValidation = (data) => {
  const studentschema = Joi.object({
    npm: Joi.number().required(),
    nama: Joi.string().required(),
    jurusan: Joi.string().required(),
  });
  return studentschema.validate(data);
};

module.exports = {
  createValidation,
};
