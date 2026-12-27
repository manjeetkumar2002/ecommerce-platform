const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    items: {
      type: [
        {
          product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
          },
          quantity: {
            type: Number,
            required: true,
            min: 1
          },
          price: {
            type: Number,
            required: true,
            min: 0
          }
        }
      ],
      required: true,
      validate: {
        validator: items => items.length > 0,
        message: "Order must contain at least one item"
      }
    },

    shippingAddress: {
      type: String,
      required: true
    },

    paymentMethod: {
      type: String,
      enum: ["upi", "credit card", "netbanking"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending"
    },

    orderStatus: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending"
    },

    subtotal: { type: Number, required: true, min: 0 },
    tax: { type: Number, required: true, min: 0 },
    shippingCost: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

const Order = mongoose.model("Order",orderSchema)

module.exports = Order