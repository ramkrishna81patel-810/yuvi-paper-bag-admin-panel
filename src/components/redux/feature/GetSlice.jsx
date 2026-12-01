import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI, signupAPI } from "../services/authServices";
import { addProductApi, getProductApi } from "../services/productServices";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      return await loginAPI(userData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

// Signup Thunk
export const signupUser = createAsyncThunk(
  "auth/signup",
  async (userData, { rejectWithValue }) => {
    try {
      return await signupAPI(userData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Signup failed"
      );
    }
  }
);



//addProduct

export const addProduct = createAsyncThunk(
  "products/add",
  async (productData, { rejectWithValue }) => {


    try {
      return await addProductApi(productData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Signup failed"
      );
    }
  }
);


export const getProduct = createAsyncThunk(
    "products/get",
    async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
        try {
            return await getProductApi({ page, limit });
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch products"
            );
        }
    }
);