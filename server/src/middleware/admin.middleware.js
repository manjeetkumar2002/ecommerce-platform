const jwt = require("jsonwebtoken");
const User = require("../models/User.model.js");

const adminMiddleware = async(req,res,next)=>{
    try {
        const { token } = req.cookies;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const { userId } = payload;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User does not exist"
            });
        }
        if(user.role!=='admin'){
            return res.status(401).json({
                success: false,
                message: "You don't have admin rights"
            })
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
}

module.exports = adminMiddleware