const Joi = require("joi");

const bannerValidation = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().trim().min(3).max(100).required(),

    link: Joi.string().uri().required(),

    status: Joi.boolean().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  next();
};

module.exports = {
  bannerValidation,
};