const mongoose = require("mongoose");

const validateObjectId = (id, entity = "Record") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error(`Invalid ${entity} id`);
    err.statusCode = 404;
    throw err;
  }
};

module.exports = validateObjectId;