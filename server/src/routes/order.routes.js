const express = require("express")
const {
    placeOrder,
    getUserOrders,
    getUserOrderById,
    cancelUserOrderById,
    getAllOrders,
    updateOrderStatus
} = require("../controllers/orders.controllers.js")
const userMiddleware = require("../middleware/user.middleware.js")
const adminMiddleware = require("../middleware/admin.middleware.js")
const orderRouter = express.Router()

orderRouter.post("/",userMiddleware,placeOrder)
orderRouter.get("/",userMiddleware,getUserOrders)
orderRouter.get("/:id",userMiddleware,getUserOrderById)
orderRouter.put("/:id/cancel",userMiddleware,cancelUserOrderById)
orderRouter.get("/admin/all",adminMiddleware,getAllOrders)
orderRouter.put("/:id/status",adminMiddleware,updateOrderStatus)

module.exports = orderRouter