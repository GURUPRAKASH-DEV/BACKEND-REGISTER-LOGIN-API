const cloudinary = require("../../config/cloudinary");

const deleteCloudinaryFile = async (publicId) => {
  await cloudinary.uploader.destroy(publicId);
};

module.exports = deleteCloudinaryFile;