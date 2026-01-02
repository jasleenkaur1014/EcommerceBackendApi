import express from "express";
import swagger from "swagger-ui-express";
import ProductRouter from "./src/features/product/product.routes.js";
import UserRouter from "./src/features/user/user.routes.js";
import bodyParser from "body-parser";
import basicAuthorizer from "./src/middlewares/basic-auth.middleware.js";
import jwtAuth from "./src/middlewares/jwt.middleware.js";
import cartRouter from "./src/features/cart/cart.routes.js";
import apiDocs from "./swagger.json" assert { type: "json" };
import cors from "cors";
import { logger } from "./src/middlewares/logger.middleware.js";
import { loggerMiddleware } from "./src/middlewares/logger.middleware.js";
import { ApplicationError } from "./src/error-handler/applicationError.js";

const app = express();

// CORS policy
var corsOption = {
  origin: "http://localhost:5500",
};
app.use(cors(corsOption));
// app.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "http://localhost:5500");
//   res.header("Access-Control-Allow-Headers", "*");
//   res.header("Access-Control-Allow-Methods", "*");
//   // return ok for preflight request
//   if (req.method == "OPTIONS") {
//     return res.sendStatus(200);
//   }
//   next();
// });

app.use(bodyParser.json());
app.use("/api-docs", swagger.serve, swagger.setup(apiDocs));

app.use(loggerMiddleware);

// for all requests related to product, redirect to product routes.
app.use("/api/products", jwtAuth, ProductRouter);
app.use("/api/users", UserRouter);
app.use("/api/cart", jwtAuth, cartRouter);

app.get("/", (req, res) => {
  res.send("Welcome to E-commerce APIs.");
});

// error handler
app.use((err, req, res, next) => {
  logger.error("Unhandled error occurred", {
    method: req.method,
    url: req.url,
    message: err.message,
    stack: err.stack,
  });

  if (err instanceof ApplicationError) {
    res.status(err.code).send(err.message);
  }

  res.status(500).send("Something went wrong, please try later");
});

// middleware to handle 404 requests
app.use((req, res) => {
  res.status(404).send("API not found!");
});

export default app;
