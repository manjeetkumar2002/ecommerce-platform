const jwt = require("jsonwebtoken")
const userMiddleware = async (req,res,next)=>{
    try {
        const {token} = req.cookie
        if(!token){
            res.status(400).json({
                success:false,
                message:"Invalid Token"
            })
        }
        // check the token is block or not with the help of redis
        //  payload contain the data we added during token creation 
        const payload = jwt.verify(token,process.env.JWT_SECRET_KEY)
        const {userId} = payload
        if(!userId){
             res.status(400).json({
                success:false,
                message:"Invalid Token"
            })
        }
        // find the user if id present in token
        const result = await User.findOne({_id})
        if(!result){
             res.status(400).json({
                success:false,
                message:"User Doesn't exist"
            })
        }

        req.body.user = result
        next();
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

module.exports = userMiddleware