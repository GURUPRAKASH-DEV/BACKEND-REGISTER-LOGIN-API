const { errorResponse } = require("../utils/common/response");

const notFoundHandler = (req, res) => {
  return errorResponse(
    res,
    404,
    `Route ${req.originalUrl} not found`
  );
};

module.exports = notFoundHandler;