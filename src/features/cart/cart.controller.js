import CartModel from "./cart.model.js";
export default class CartController {
  addItemToCart(req, res) {
    const { productID, quantity } = req.query;
    const userID = req.userID;
    // console.log(userID);

    CartModel.addItemInCart(productID, userID, quantity);
    res.status(201).send("Cart is updated");
  }

  getCartItem(req, res) {
    const userID = req.userID;
    // console.log(userID);
    const cartItem = CartModel.getAllCartItems(userID);
    res.status(200).send(cartItem);
  }

  deleteItem(req, res) {
    const userID = req.userID;
    const cartItemID = req.params.id;
    // console.log(cartItemID);
    const error = CartModel.deleteItemFromCart(cartItemID, userID);
    if (error) {
      return res.status(404).send(error);
    }
    return res.status(200).send("Item deleted succesfully!");
  }
}
