const express = require("express");
const { register, login, logout, forgetPassword, resetPassword ,checkAuth } = require("../controllers/auth.controllers.js");
const userMiddleware = require("../middleware/user.middleware.js");
const authRouter = express.Router();

authRouter.post("/register",register)
authRouter.post("/login",login)
authRouter.post("/logout",logout)
authRouter.post("/forget-password",forgetPassword)
authRouter.put("/reset-password/:token",resetPassword)
authRouter.get("/checkAuth",userMiddleware,checkAuth)
module.exports = authRouter