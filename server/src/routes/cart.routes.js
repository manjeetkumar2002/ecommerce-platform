const express = require("express")
const {
    getCart,
    changeItemQuantity,
    addItemToCart,
    removeFromCart,
    clearCart
} = require("../controllers/cart.controllers.js")
const userMiddleware = require("../middleware/user.middleware.js")
const cartRouter = express.Router();

cartRouter.get("/",userMiddleware,getCart)
cartRouter.post("/items",userMiddleware,addItemToCart)
cartRouter.put("/items/:productId",userMiddleware,changeItemQuantity)
cartRouter.delete("/items/:productId",userMiddleware,removeFromCart)
cartRouter.delete("/",userMiddleware,clearCart)

module.exports = cartRouter