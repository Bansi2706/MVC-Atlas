const { products } = require("../data/products");

/* HOME / PRODUCT PAGE */
const productHome = (req, res) => {
    res.render("index", {
        user: req.user,
        products
    });
};

/* ADD TO CART */
const addToCart = (req, res) => {
    let cart = req.cookies.cart || [];
    cart.push(req.body);

    res.cookie("cart", cart, { httpOnly: true });
    res.redirect("/");
};

/* VIEW CART (optional but good for viva) */
const viewCart = (req, res) => {
    const cart = req.cookies.cart || [];
    res.send(cart);
};

module.exports = {
    productHome,
    addToCart,
    viewCart
};
