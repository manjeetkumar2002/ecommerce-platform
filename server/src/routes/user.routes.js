const express = require("express");
const {
  getProfile,
  updateProfile,
  deleteProfile,
  addAddress,
  deleteAddress,
  updateAddress,
  getWishlist,
  adddProductToWhishlist,
  removeProductFromWhishlist,
} = require("../controllers/user.controllers");
const userMiddleware = require("../middleware/user.middleware.js");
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

const userRouter = express.Router();

userRouter.get("/profile",userMiddleware, getProfile);
userRouter.put("/profile", userMiddleware,updateProfile);
userRouter.delete("/profile",userMiddleware, deleteProfile);
userRouter.post("/address",userMiddleware,addAddress);
userRouter.put("/address/:id",userMiddleware,updateAddress);
userRouter.delete("/address/:id",userMiddleware,deleteAddress);
userRouter.get("/wishlist",userMiddleware, getWishlist);
userRouter.post("/wishlist/:productId", userMiddleware,adddProductToWhishlist);
userRouter.delete("/wishlist/:productId", userMiddleware,removeProductFromWhishlist);
module.exports =  userRouter