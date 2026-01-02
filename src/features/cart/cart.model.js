import UserModel from "../user/user.model.js";
import ProductModel from "../product/product.model.js";
export default class CartModel {
  constructor(productID, userID, quantity, id) {
    this.productID = productID;
    this.userID = userID;
    this.quantity = quantity;
    this.id = id;
  }

  static getAllCartItems(userID) {
    return cartItems.filter((u) => u.userID == userID);
  }

  static addItemInCart(productID, userID, quantity) {
    const qty = Number(quantity);

    if (!qty || qty <= 0) {
      return "Quantity must be greater than 0";
    }

    const user = UserModel.getAll().find((u) => u.id == userID);
    if (!user) {
      return "User not found!";
    }

    const product = ProductModel.getAll().find((p) => p.id == productID);
    if (!product) {
      return "Product not found!";
    }

    const existingCartItem = cartItems.find(
      (item) => item.userID == userID && item.productID == productID
    );

    if (existingCartItem) {
      existingCartItem.quantity += qty;
      return existingCartItem;
    }

    const cartItem = new CartModel(productID, userID, qty);
    cartItem.id = cartItems.length + 1;
    cartItems.push(cartItem);
    return cartItem;
  }

  static deleteItemFromCart(cartItemID, userID) {
    const cartItemIndex = cartItems.findIndex(
      (i) => i.id == cartItemID && i.userID == userID
    );
    if (cartItemIndex < 0) {
      return "Item not found";
    } else {
      cartItems.splice(cartItemIndex, 1);
    }
  }
}

var cartItems = [new CartModel(1, 2, 1, 1), new CartModel(2, 1, 2, 2)];
