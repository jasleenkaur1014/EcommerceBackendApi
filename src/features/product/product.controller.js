import ProductModel from "./product.model.js";

export default class ProductController {
  getAllProducts(req, res) {
    const products = ProductModel.getAll();
    res.status(200).send(products);
  }

  addProduct(req, res) {
    // console.log(req.body);
    // console.log("This is a post request");
    // res.status(200).send("POST request received!");

    const { name, price, sizes } = req.body;
    const newProduct = {
      name,
      price: parseFloat(price),
      sizes: sizes.split(","),
      imageUrl: req.file.filename,
    };

    const createdRecord = ProductModel.addProducts(newProduct);
    res.status(201).send(createdRecord);
  }

  rateProduct(req, res) {
    const userID = req.query.userID;
    const productID = req.query.productID;
    const rating = req.query.rating;

    try {
      ProductModel.rateProduct(userID, productID, rating);
    } catch (err) {
      return res.status(400).send(err.message);
    }
    return res.status(200).send("Rating has been added!");
  }

  getOneProduct(req, res) {
    const id = req.params.id;
    const product = ProductModel.getOneProduct(id);
    if (!product) {
      res.status(404).send("Product not found");
    } else {
      return res.status(200).send(product);
    }
  }

  filterProducts(req, res) {
    const minPrice = Number(req.query.minPrice);
    const maxPrice = Number(req.query.maxPrice);
    const category = req.query.category;

    // console.log(minPrice, maxPrice, category);

    const result = ProductModel.filterProduct(minPrice, maxPrice, category);

    res.status(200).send(result);
  }
}
