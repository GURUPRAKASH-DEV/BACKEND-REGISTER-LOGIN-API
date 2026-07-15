
const deleteFile = require("../../utils/feature/deleteFile");
const { errorResponse } = require("../../utils/common/response");

const validateBannerImages = (req, res, next) => {
  const { desktopImage, mobileImage } = req.files || {};

  if (!desktopImage) {
    if (mobileImage) {
      deleteFile(mobileImage[0].path);
      console.log("Deleted uploaded mobile image");
    }

    return errorResponse(
      res,
      400,
      "Desktop image is required"
    );
  }

  if (!mobileImage) {
    if (desktopImage) {
      deleteFile(desktopImage[0].path);
      console.log("Deleted uploaded desktop image");
    }

    return errorResponse(
      res,
      400,
      "Mobile image is required"
    );
  }

  next();
};

module.exports = validateBannerImages;