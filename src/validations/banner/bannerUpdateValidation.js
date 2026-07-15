const Joi = require("joi");

const bannerUpdateValidation = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().trim().min(3).max(100),

    link: Joi.string().uri(),

    status: Joi.boolean(),
  });

  const { error } = schema.validate(req.body || {});

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  next();
};

module.exports = bannerUpdateValidation;