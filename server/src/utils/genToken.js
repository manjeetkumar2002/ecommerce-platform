const jwt = require("jsonwebtoken");

const genToken = (userId) => {
    return jwt.sign(
        { userId },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: "1d"
        }
    );
};

module.exports = genToken;