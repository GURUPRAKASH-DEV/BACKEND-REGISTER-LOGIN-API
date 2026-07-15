const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const validateBannerImages = require("../validations/banner/validateBannerImages");
const { bannerValidation } = require("../validations/banner/bannerValidation");
const bannerUpdateValidation = require("../validations/banner/bannerUpdateValidation");
const bannerListValidation = require("../validations/banner/bannerListValidation");
const authMiddleware = require("../middleware/authMiddleware");

const {
  createBanner,
  getAllBanners,
  getBannerById,
  updateBanner,
  deleteBanner,
} = require("../controllers/bannerController");

router.post(
  "/",
  upload.fields([
    { name: "desktopImage", maxCount: 1 },
    { name: "mobileImage", maxCount: 1 },
  ]),
  authMiddleware,
  validateBannerImages,
  bannerValidation,
  createBanner
);

router.get("/", authMiddleware, bannerListValidation, getAllBanners);

router.get("/:id",authMiddleware, getBannerById);

router.put(
  "/:id",
  upload.fields([
    { name: "desktopImage", maxCount: 1 },
    { name: "mobileImage", maxCount: 1 },
  ]),
  authMiddleware,
  bannerUpdateValidation,
  updateBanner
);

router.delete("/:id", authMiddleware, deleteBanner);

module.exports = router;