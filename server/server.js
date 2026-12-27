const express = require("express")
require("dotenv").config()
const app = express();
const PORT = process.env.PORT || 5000
const connectDB = require("./src/config/database.js");
const authRouter = require("./src/routes/auth.routes.js")
const cookieParser = require("cookie-parser");
const productRouter = require("./src/routes/product.routes.js");
const cors = require("cors");
const userRouter = require("./src/routes/user.routes.js");
const cartRouter = require("./src/routes/cart.routes.js");
const orderRouter = require("./src/routes/order.routes.js");
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(cookieParser());
app.use(express.json());
app.use('/api/auth',authRouter);
app.use("/api/products",productRouter)
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)
const initializeConnection = async ()=>{
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Listening at port: ${PORT}`);
    })
};

initializeConnection();