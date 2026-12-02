import { addProduct, getProduct, getProductById, loginUser, signupUser } from "./GetSlice";

const { createSlice } = require("@reduxjs/toolkit");

const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    singleProduct: null,
};

const authSlice = createSlice({
    name: "auth",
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
            // Login Pending
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Login Success
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })

            // Login Failed
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Signup Pending
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Signup Success
            .addCase(signupUser.fulfilled, (state, action) => {
                state.loading = false;
            })

            // Signup Failed
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            //Product
            .addCase(addProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Signup Success
            .addCase(addProduct.fulfilled, (state, action) => {
                state.loading = false;
            })

            // Signup Failed
            .addCase(addProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getProduct.fulfilled, (state, action) => {
                console.log(action.payload, 'action.payload');
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(getProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.singleProduct = action.payload;
            })
    },
});


export const { logout, clearError } = authSlice.actions;

export default authSlice.reducer;