const { Router } = require("express");
const { productHome, addToCart, viewCart } = require("../Controllers/productController");
const { newAuth } = require("../Middleware/userMiddleware");

const productRoute = Router();

/* Home Page (Products) */
productRoute.get("/", newAuth, productHome);

/* Add to Cart */
productRoute.post("/add-to-cart", newAuth, addToCart);

/* View Cart */
productRoute.get("/cart", newAuth, viewCart);

module.exports = { productRoute };
