export const getCart = (req,res)=>{
    try {
        const user = req.user
        if(!user){
            return res.status(400).json({
                message:"Authentication is required"
            })
        }

        return res.status(200).json({
            cart:user.cart,
            message:"Cart fetch successfully"
        })
    } catch (error) {
        
    }
}

export const changeItemQuantity = (req,res)=>{

}

export const addItemToCart = (req,res)=>{

}

export const removeFromCart=(req,res)=>{

}

export const clearCart=(req,res)=>{

}

module.exports = {
    getCart,
    changeItemQuantity,
    addItemToCart,
    removeFromCart,
    clearCart
}