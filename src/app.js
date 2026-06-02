const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const limiter = require("./middlewares/rateLimiter");
const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();

// =============================
// MIDDLEWARES
// =============================
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(limiter);

// =============================
// ROUTES
// =============================
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// =============================
// ROUTE TEST
// =============================
app.get("/", (req, res) => {
  res.json({
    message: "API Backend Fonctionnelle ✅"
  });
});

// =============================
// MIDDLEWARE ERREURS
// =============================
app.use(errorMiddleware);

module.exports = app;