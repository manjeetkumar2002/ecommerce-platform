const mongoose = require("mongoose")
// Field purposes:

// name: Category display name, such as "Electronics".
// slug: URL-friendly name, such as "electronics".
// description: Category description for category pages.
// image: Category banner or icon.
// parent: Creates subcategories. For example, "Mobile Phones" can have "Electronics" as its parent.
// isActive: Hide or show categories without deleting them.
// sortOrder: Controls category display order.
// timestamps: Automatically stores creation and update dates.
// Use cases:

// Admin creates, updates, or deletes categories.
// Users browse categories and subcategories.
// Products are filtered by category.
// Category pages use the slug in URLs.
// A category can contain multiple products.
// Parent categories can organize subcategories.
// Note: Your Product.model.js currently stores category as a string. To use this model properly, change it to:
const categorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    slug:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    description:{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:""
    },
    parent:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        default: null
    },
    isActive:{
        type:Boolean,
        default:true
    },
    sortOrder:{
        type:Number,
        default:0
    }
},{
    timestamps:true
})

const Category = mongoose.model("Category",categorySchema)

module.exports = Category