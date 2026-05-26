const express = require("express");
const app = express();
const authRoutes =
require("./routes/authRoutes");
const profileRoutes =
    require("./routes/profileRoutes");
const productRoutes =
    require("./routes/productRoutes");
const categoryRoutes =
    require("./routes/categoryRoutes");
const brandRoutes =
    require("./routes/brandRoutes");
app.use(express.json());
app.use("/api", authRoutes);
app.use("/api", profileRoutes);
app.use("/api", productRoutes);
app.use("/api", categoryRoutes);
app.use("/api", brandRoutes);

module.exports = app;