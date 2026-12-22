// Base path: `/api/users`

// | Method | Route | Description | Access |
// |---|---|---|---|
// | GET | `/profile` | Get the logged-in user's profile | Authenticated |
// | PUT | `/profile` | Update profile | Authenticated |
// | DELETE | `/profile` | Delete account | Authenticated |
// | POST | `/address` | Add address | Authenticated |
// | PUT | `/address/:id` | Update address | Authenticated |
// | DELETE | `/address/:id` | Delete address | Authenticated |
// | GET | `/wishlist` | Get wishlist | Authenticated |
// | POST | `/wishlist/:productId` | Add product to wishlist | Authenticated |
// | DELETE | `/wishlist/:productId` | Remove product from wishlist | Authenticated |
const User = require("../models/User.model.js");
const Product = require("../models/Product.model.js");
const getProfile = (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const safeUser = user.toObject();
    delete safeUser.password;
    delete safeUser.resetPasswordToken;
    delete safeUser.resetPasswordExpire;

    return res.status(200).json({
      success: true,
      user: safeUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateProfile = () => {};

const deleteProfile = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    await User.findByIdAndDelete(user._id);
    return res.status(200).json({
      message: "User Deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
//  address:[
//         {
//             street:String,
//             city:String,
//             state:String,
//             zipcode:String,
//             country:String,
//             isDefault:Boolean
//         }
//     ],

const addAddress = async (req, res) => {
  try {
    const { street, city, state, zipcode, country } = req.body;
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }
    if (!street || !city || !state || !zipcode || !country) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    user.address = {
      street,
      city,
      state,
      zipcode,
      country,
    };
    await user.save();

    return res.status(200).json({
      message: "Address added successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const updateAddress =  async(req,res)=>{
    try {
    const { street, city, state, zipcode, country } = req.body;
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }
    if (!street || !city || !state || !zipcode || !country) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    user.address = {
      street,
      city,
      state,
      zipcode,
      country,
    };
    await user.save();

    return res.status(200).json({
      message: "Address updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}
const deleteAddress = async(req,res)=>{
    try {
   
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }
   

    user.address = null;
    await user.save();

    return res.status(200).json({
      message: "Address deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

const getWishlist = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    await user.populate("wishlist");
    return res.status(200).json({
      success: true,
      wishlist: user.wishlist,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const adddProductToWhishlist = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const alreadyAdded = user.wishlist.some(
      (productId) => productId.toString() === product._id.toString()
    );
    if (alreadyAdded) {
      return res.status(409).json({
        success: false,
        message: "Product is already in the wishlist",
      });
    }

    user.wishlist.push(product._id);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Product added to wishlist",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const removeProductFromWhishlist = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const productIndex = user.wishlist.findIndex(
      (productId) => productId.toString() === req.params.productId
    );
    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product is not in the wishlist",
      });
    }

    user.wishlist.splice(productIndex, 1);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  deleteProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  getWishlist,
  adddProductToWhishlist,
  removeProductFromWhishlist,
};
