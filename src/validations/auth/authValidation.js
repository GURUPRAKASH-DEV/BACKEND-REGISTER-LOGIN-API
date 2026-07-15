
const Joi = require("joi");
const { errorResponse } = require("../../utils/common/response");

// Register Validation
const registerValidation = (req, res, next) => {

    if (!req.body || Object.keys(req.body).length === 0) {
    return errorResponse(
      res,
      400,
      "Request body is required"
    );
  }

  const schema = Joi.object({
    name: Joi.string().min(3).max(15).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return errorResponse(
      res,
      400,
      error.details[0].message
    );
  }

  next();
};

// Login Validation
const loginValidation = (req, res, next) => {

    if (!req.body || Object.keys(req.body).length === 0) {
    return errorResponse(
      res,
      400,
      "Request body is required"
    );
  }

  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return errorResponse(
      res,
      400,
      error.details[0].message
    );
  }

  next();
};

module.exports = {
  registerValidation,
  loginValidation,
};