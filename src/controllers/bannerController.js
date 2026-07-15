const bannerService = require("../services/bannerService");
const { successResponse, errorResponse } = require("../utils/common/response");

// CREATE BANNER
exports.createBanner = async (req, res) => {
  try {
    const banner = await bannerService.createBanner(
      req.body,
      req.files,
      req.user.id,
    );

    return successResponse(res, 201, "Banner created successfully", banner);
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

//GET ALL BANNERS
exports.getAllBanners = async (req, res) => {
  try {
    const banners = await bannerService.getAllBanners(req.query, req.user.id);

    return successResponse(res, 200, banners.message, {
      banners: banners.banners,
      pagination: banners.pagination,
    });
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

//GET SINGLE BANNER
exports.getBannerById = async (req, res) => {
  try {
    const banner = await bannerService.getBannerById(
      req.params.id,
      req.user.id,
    );

    return successResponse(res, 200, "Banner fetched successfully", banner);
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

// UPDATE BANNER
exports.updateBanner = async (req, res) => {
  try {
    const banner = await bannerService.updateBanner(
      req.params.id,
      req.body,
      req.files,
      req.user.id,
    );

    return successResponse(res, 200, "Banner updated successfully", banner);
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

// DELETE BANNER
exports.deleteBanner = async (req, res) => {
  try {
    await bannerService.deleteBanner(req.params.id, req.user.id);

    return successResponse(res, 200, "Banner deleted successfully");
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};
