
// Send a success JSON response
const successResponse = (res, statusCode, message, data) => {
  const response = {
    success: true,
    message,
  };

  // Only include "data" key when something is passed.
  // This keeps delete responses clean (no empty data field).
  if (data !== undefined) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

// Send an error JSON response
const errorResponse = (res, statusCode, message) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  successResponse,
  errorResponse,
};
