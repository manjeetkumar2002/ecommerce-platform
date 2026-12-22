const getProfile = (req, res) => {
    try {
        const user = req.user;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const safeUser = user.toObject();
        delete safeUser.password;
        delete safeUser.resetPasswordToken;
        delete safeUser.resetPasswordExpire;

        return res.status(200).json({
            success: true,
            user: safeUser
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = { getProfile };



