
import { createSlice } from "@reduxjs/toolkit";

import {
    loginUser,
    signupUser,
    addProduct,
    getProduct,
    getProductById
} from "./GetSlice";

import { getAllQuotes, getQueueRequests, sendQuote } from "../services/QueutRequetService";

const initialState = {
    // Auth
    user: null,
    token: null,
    isAuthenticated: false,

    // Loading and Error
    loading: false,
    error: null,

    // Products
    products: [],
    singleProduct: null,

    // Quote Requests
    queueRequests: [],
    quotes: [],
    sendQuoteLoading: false,
    sendQuoteSuccess: false,
    sendQuoteError: null,
};

const authSlice = createSlice({
    name: "app",
    initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
        },

        clearError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {

        builder

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // SIGNUP
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signupUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ADD PRODUCT
            .addCase(addProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addProduct.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // GET ALL PRODUCTS
            .addCase(getProduct.pending, (state) => {
                state.loading = true;
            })
            .addCase(getProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.data;
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // GET PRODUCT BY ID
            .addCase(getProductById.fulfilled, (state, action) => {
                state.singleProduct = action.payload;
            })

            // GET ALL QUOTE REQUESTS
            .addCase(getQueueRequests.pending, (state) => {
                state.loading = true;
            })
            .addCase(getQueueRequests.fulfilled, (state, action) => {
                state.loading = false;
                state.queueRequests = action.payload.data;
            })
            .addCase(getQueueRequests.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getAllQuotes.fulfilled, (state, action) => {
                state.loading = false;
                state.quotes = action.payload.data;
            })

            //send quotation for email 
            .addCase(sendQuote.pending, (state) => {
                state.sendQuoteLoading = true;
                state.sendQuoteSuccess = false;
                state.sendQuoteError = null;
            })

            .addCase(sendQuote.fulfilled, (state, action) => {
                state.sendQuoteLoading = false;
                state.sendQuoteSuccess = true;
                state.sendQuoteError = null;
            })

            .addCase(sendQuote.rejected, (state, action) => {
                state.sendQuoteLoading = false;
                state.sendQuoteSuccess = false;
                state.sendQuoteError =
                    action.payload?.message || "Failed to send quotation";
            })

    },
});

export const { logout, clearError } = authSlice.actions;

export default authSlice.reducer;
