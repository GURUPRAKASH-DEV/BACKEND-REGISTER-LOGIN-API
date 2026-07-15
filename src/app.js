const express = require("express");
const path = require("path");

const app = express();

app.use(express.json()); //reuest convert to json 

app.use(
  "/uploads",
 express.static(path.join(__dirname, "../uploads"))
);

const multerErrorHandler = require("./middleware/multerErrorHandler");
const notFoundHandler = require("./middleware/notFoundHandler");

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const bannerRoutes = require("./routes/bannerRoutes");
app.use("/api/banner", bannerRoutes);

app.use(multerErrorHandler);

app.use(notFoundHandler);


module.exports = app;