const cloudinary = require("../../config/cloudinary");

const uploadToCloudinary = async (filePath, folder) => {

  const result = await cloudinary.uploader.upload(filePath, {
    folder,
  });

  console.log("Cloudinary Response:", result);
  return result;

};

module.exports = uploadToCloudinary;