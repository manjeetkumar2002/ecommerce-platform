const jwt = require("jsonwebtoken");

const genToken =async (userId)=>{
     const payload = {
        userId
    };

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: "1d"
        }
    );
}

module.exports = genToken