const Banner = require("../models/Banner");
const uploadToCloudinary = require("../utils/cloudinary/uploadToCloudinary");
const deleteFile = require("../utils/feature/deleteFile");
const deleteCloudinaryFile = require("../utils/cloudinary/deleteCloudinaryFile");
const validateObjectId = require("../utils/common/validateObjectId");
const mongoose = require("mongoose");

const {
  getPagination,
  getPaginationMeta,
  getSearchFilter,
  getStatusFilter,
  getSort,
} = require("../utils/banner/bannerQuery");

// CREATE BANNER
const createBanner = async (body, files, userId) => {
  console.log("Logged In User:", userId);

  const { name, link, status } = body;

  const desktopLocalPath = files.desktopImage[0].path;
  const mobileLocalPath = files.mobileImage[0].path;

  const existingBanner = await Banner.findOne({
    name: name.trim(),
  });

  if (existingBanner) {
    deleteFile(desktopLocalPath);
    console.log("duplicate name desktop file deleted", desktopLocalPath);
    deleteFile(mobileLocalPath);
    console.log("duplicate name mobile file deleted", mobileLocalPath);

    const err = new Error("Banner name already exists");
    err.statusCode = 400;
    throw err;
  }

  let desktopResult;
  let mobileResult;

  try {
    desktopResult = await uploadToCloudinary(
      desktopLocalPath,
      "banners/desktop",
    );

    console.log("Desktop Result:", desktopResult);

    mobileResult = await uploadToCloudinary(mobileLocalPath, "banners/mobile");

    console.log("Mobile Result:", mobileResult);

    const banner = await Banner.create({
      name,
      link,
      status,
      desktopImage: {
        url: desktopResult.secure_url,
        publicId: desktopResult.public_id,
      },

      mobileImage: {
        url: mobileResult.secure_url,
        publicId: mobileResult.public_id,
      },
      user: userId,
    });

    return banner;
  } finally {
    deleteFile(desktopLocalPath);
    console.log("DESKTOP IMAGE:", desktopLocalPath, "File Deleted Succesfully");

    deleteFile(mobileLocalPath);
    console.log("MOBILE IMAGE:", mobileLocalPath, "File Deleted Succesfully");
  }
};

// GET ALL BANNERS

const getAllBanners = async (query, userId) => {
  const { page, limit, search, status, sortBy, order } = query;

  const {
    page: currentPage,
    limit: pageLimit,
    skip,
  } = getPagination(page, limit);

  const filter = {
    ...getSearchFilter(search),
    ...getStatusFilter(status),
    user: new mongoose.Types.ObjectId(userId),
  };

  const sort = getSort(sortBy, order);

  const banners = await Banner.aggregate([
    {
      $match: filter,
    },
    {
      $sort: sort,
    },
    {
      $skip: skip,
    },
    {
      $limit: pageLimit,
    },
    {
      $project: {
        __v: 0,
        updatedAt: 0,
        "desktopImage.publicId": 0,
        "mobileImage.publicId": 0,
      },
    },
  ]);

  const totalRecords = await Banner.countDocuments(filter);
  const pagination = getPaginationMeta(currentPage, pageLimit, totalRecords);

  return {
    banners,
    pagination,
    message:
      banners.length > 0 ? "Banners fetched successfully" : "No banners found",
  };
};

//GET SINGLE BANNER

const getBannerById = async (id, userId) => {
  validateObjectId(id, "Banner");
  const banner = await Banner.findOne({
    _id: id,
    user: userId,
  });

  if (!banner) {
    const err = new Error("Banner not found");
    err.statusCode = 404;
    throw err;
  }

  return banner;
};

// UPDATE BANNER
const updateBanner = async (id, body = {}, files = {}, userId) => {
  validateObjectId(id, "Banner");
  const banner = await Banner.findOne({
    _id: id,
    user: userId,
  });

  if (!banner) {
    if (files.desktopImage) {
      deleteFile(files.desktopImage[0].path);
      console.log("Deleted local desktop file");
    }

    if (files.mobileImage) {
      deleteFile(files.mobileImage[0].path);
      console.log("Deleted local mobile file");
    }

    const err = new Error("Banner not found");
    err.statusCode = 404;
    throw err;
  }

  const updateData = {};

  // Body fields
  if (body.name) {
    updateData.name = body.name;
  }

  if (body.link) {
    updateData.link = body.link;
  }

  if (body.status !== undefined) {
    updateData.status = body.status;
  }

  if (files.desktopImage) {
    const desktopLocalPath = files.desktopImage[0].path;

    console.log("New Desktop Image:", desktopLocalPath);

    try {
      // Upload new image
      const desktopResult = await uploadToCloudinary(
        desktopLocalPath,
        "banners/desktop",
      );
      console.log("URL:", desktopResult.secure_url);
      console.log("Public ID:", desktopResult.public_id);

      // Delete old image
      await deleteCloudinaryFile(banner.desktopImage.publicId);

      console.log("Old Desktop Image Deleted:", banner.desktopImage.publicId);

      updateData.desktopImage = {
        url: desktopResult.secure_url,
        publicId: desktopResult.public_id,
      };
    } finally {
      deleteFile(desktopLocalPath);
      console.log("Local Desktop File Deleted", desktopLocalPath);
    }
  }

  if (files.mobileImage) {
    const mobileLocalPath = files.mobileImage[0].path;

    console.log("New Mobile Image:", mobileLocalPath);

    try {
      const mobileResult = await uploadToCloudinary(
        mobileLocalPath,
        "banners/mobile",
      );
      console.log("URL:", mobileResult.secure_url);
      console.log("Public ID:", mobileResult.public_id);

      await deleteCloudinaryFile(banner.mobileImage.publicId);

      console.log("Old Mobile Image Deleted:", banner.mobileImage.publicId);

      updateData.mobileImage = {
        url: mobileResult.secure_url,
        publicId: mobileResult.public_id,
      };
    } finally {
      deleteFile(mobileLocalPath);
      console.log("Local Mobile File Deleted");
    }
  }
  //use try catch

  if (Object.keys(updateData).length === 0) {
    return banner;
  }

  return await Banner.findOneAndUpdate(
    {
      _id: id,
      user: userId,
    },
    updateData,
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
};

//DELETE BANNER

const deleteBanner = async (id, userId) => {
  validateObjectId(id, "Banner");
  const banner = await Banner.findOne({
    _id: id,
    user: userId,
  });

  if (!banner) {
    const err = new Error("Banner not found");
    err.statusCode = 404;
    throw err;
  }

  await deleteCloudinaryFile(banner.desktopImage.publicId);
  console.log(
    "Desktop Cloudinary Image Deleted:",
    banner.desktopImage.publicId,
  );

  await deleteCloudinaryFile(banner.mobileImage.publicId);
  console.log("Mobile Cloudinary Image Deleted:", banner.mobileImage.publicId);

  await Banner.findOneAndDelete({
    _id: id,
    user: userId,
  });
};

module.exports = {
  createBanner,
  getAllBanners,
  getBannerById,
  updateBanner,
  deleteBanner,
};
