const multer = require("multer");

const multerErrorHandler = (err, req, res, next) => {  //4 parameters irundha Express idha error handler-nu identify pannum.

  if (err instanceof multer.MulterError) {

    switch (err.code) {

      case "LIMIT_UNEXPECTED_FILE":
        return res.status(400).json({
          success: false,
          message:
            "Only one desktop image and one mobile image are allowed.",
        });

      case "LIMIT_FILE_SIZE":
        return res.status(400).json({
          success: false,
          message: "Maximum file size is 5 MB.",
        });

      default:
        return res.status(400).json({
          success: false,
          message: err.message,
        });
    }
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  next();
};

module.exports = multerErrorHandler;