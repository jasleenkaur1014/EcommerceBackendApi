import express from "express";
import CartController from "./cart.controller.js";

let cartRouter = express.Router();

let cartController = new CartController();

cartRouter.post("/", cartController.addItemToCart);
cartRouter.get("/", cartController.getCartItem);
cartRouter.delete("/:id", cartController.deleteItem);

export default cartRouter;
