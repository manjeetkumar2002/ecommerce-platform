import {createAsyncThunk} from "@reduxjs/toolkit"
import api from "../../services/api"

// POST /api/auth/register
// POST /api/auth/login
// POST /api/auth/logout
// POST /api/auth/forget-password
// PUT  /api/auth/reset-password/:token

export const forgetPassword = createAsyncThunk(
    "auth/forgetpassword",
    async (userEmail,{rejectWithValue})=>{
        try {
            const response = await api.post("/auth/forget-password", {
                email: userEmail
            });
            return response.data
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "forget passoword error"
            )
        }
    }
)

export const resetPassword = createAsyncThunk(
    "auth/resetPassword",
    async ({ token, password }, { rejectWithValue }) => {
        try {
            const response = await api.put(`/auth/reset-password/${token}`, {
                password
            });
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Password reset failed"
            );
        }
    }
)

export const isAuth = createAsyncThunk(
    "auth/isAuth",
    async(_,{rejectWithValue})=>{
        try {
            const response = await api.get("/auth/checkAuth")
            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            )
        }
    }
)
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials,{rejectWithValue}) => {
        try {
            const response = await api.post("/auth/login",credentials);
            console.log("login response :",response.data)
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            )
        }
    }

)

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData,{rejectWithValue})=>{
        try {
            const response = await api.post("/auth/register",userData);
            console.log("register response : ",response.data);
            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Registration failed"
            )            
        }
    }
)

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_,{rejectWithValue})=>{
        try {
            const response = await api.post("/auth/logout")
            console.log("logout response : ",response.data);
            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response.data.message || "Logout failed"
            )
        }
       
    }
)

