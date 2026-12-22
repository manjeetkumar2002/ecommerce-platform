import { createSlice } from "@reduxjs/toolkit";
import { loginUser,registerUser,logoutUser,isAuth } from "./authThunk";


const initialState = {
    user:null,
    isAuthenticated:false,
    loading:false,
    error:null
}
const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{
        builder
        // REGISTER
        .addCase(registerUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(registerUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.error=null;
            state.user=action.payload?.user;
            state.isAuthenticated=true;
        })
        .addCase(registerUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        // LOGIN
        .addCase(loginUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(loginUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.error=null;
            state.user=action.payload?.user;
            state.isAuthenticated=true;
        })
        .addCase(loginUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        .addCase(logoutUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(logoutUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.error=null;
            state.user=null;
            state.isAuthenticated=false;
        })
        .addCase(logoutUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        .addCase(isAuth.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(isAuth.fulfilled,(state,action)=>{
            state.loading=false;
            state.error=null;
            state.user=action.payload?.user;
            state.isAuthenticated=true;
        })
        .addCase(isAuth.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })

    }
})

export default authSlice.reducer;