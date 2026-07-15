const multer = require("multer"); //File upload package import pannrom.
const path = require("path"); //File path and extension handle panna Node.js package.

// Storage Configuration

const storage = multer.diskStorage({   // Multer-ku sollrom Disk (Folder)-la save pannum.
  
  destination: (req, file, cb) => {
    if (file.fieldname === "desktopImage") {
      cb(null, "uploads/desktop");
    } else if (file.fieldname === "mobileImage") {
      cb(null, "uploads/mobile");
    }
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName + path.extname(file.originalname)
    );
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpg|jpeg|png|webp/;

  const extName = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimeType = allowedTypes.test(file.mimetype);

  if (extName && mimeType) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

// Upload Middleware
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

module.exports = upload;