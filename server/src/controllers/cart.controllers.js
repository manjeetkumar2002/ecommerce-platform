export const getCart = (req,res)=>{
    try {
        const user = req.body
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

export const removeItemFromCart=(req,res)=>{

}

export const clearCart=(req,res)=>{

}