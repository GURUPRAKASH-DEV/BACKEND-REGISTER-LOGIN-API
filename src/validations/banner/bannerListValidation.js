const Joi = require("joi");

const bannerListValidation = (req, res, next) => {
  const schema = Joi.object({
    page: Joi.number().integer().min(1).default(1),

    limit: Joi.number().integer().min(1).max(100).default(10),

    search: Joi.string().allow("").optional(),

    status: Joi.boolean(),

    sortBy: Joi.string()
      .valid("name","createdAt")
      .default("createdAt"),

    order: Joi.string()
      .valid("asc", "desc")
      .default("asc"),
  });

  const { error, value } = schema.validate(req.query);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  req.query = value;

  next();
};

module.exports = bannerListValidation;