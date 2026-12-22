const Product = require("../models/Product.model.js")
// 1. Request mein kya aa raha hai?
//         ↓
// 2. Kya input valid hai?
//         ↓
// 3. User ko permission hai?
//         ↓
// 4. Database se kya chahiye?
//         ↓
// 5. Database mein kya operation karna hai?
//         ↓
// 6. Client ko kya response dena hai?
const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      comparePrice,
      costPerItem,
      barcode,
      quantity,
      images,
      category,
      subcategory,
      tags,
      attributes,
      isFeatured
    } = req.body;

    const seller = req.body.user._id
    req.body.seller = seller
    if(!name || !description || !price || !quantity){
        res.status(400).json({
          success:false,
          message:"Some Fields are missing"
        })
    }

    const product = await Product.create(req.body)
    if(!product){
        res.status("Some error occur")
    }
    res.status(201).json({
        message:"Product created Successfully",
        product
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
};

const getAllProducts = async (req,res) => {
  try {
    const products = await Product.find()
    res.status(200).json({
      success:false,
      products,
      message:"Products fetch successfully"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}

const getFeaturedProducts = async (req,res) => {
  try {
    const products = await Product.find({isFeatured:true})
    res.status(200).json({
      success:false,
      products,
      message:"Featured Product fetch successfully"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}

const searchProduct = async (req,res) => {
  
}
const getProductById = async(req,res)=>{
  try {
    const {id} = req.params;
    if(!id){
      res.status(400).json({
        message:"Id is missing"
      })
    }
    const product = await Product.findById(id);

    if(!product){
      res.status(400).json({
        message:"Product not found"
      })
    }

    res.status(200).json({
      success:true,
      product,
      message:"Product found successfully"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}

const updateProductById = async(req,res)=>{

}

const deleteProductById = async(req,res)=>{
  try {
    const {id} = req.params;
    if(!id){
      res.status(400).json({
        message:"Id is missing"
      })
    }
    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success:true,
      message:"Product found successfully"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })
  }
}


module.exports = {createProduct,getAllProducts,getFeaturedProducts,searchProduct,getProductById,updateProductById,deleteProductById}
