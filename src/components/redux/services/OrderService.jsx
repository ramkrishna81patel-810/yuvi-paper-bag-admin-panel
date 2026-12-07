
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../config/axiosInstance";


// CREATE ORDER FROM ACCEPTED QUOTE
export const createOrder = createAsyncThunk(
    "order/createOrder",
    async (quoteId, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                `/order/create/${quoteId}`
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to create order"
                }
            );
        }
    }
);

// GET ALL ORDERS
export const getAllOrders = createAsyncThunk(
    "order/getAllOrders",
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/order/getall");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to fetch orders"
                }
            );
        }
    }
);

// GET ORDER BY ID
export const getOrderById = createAsyncThunk(
    "order/getOrderById",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/order/get/${id}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to fetch order"
                }
            );
        }
    }
);

// UPDATE ORDER
export const updateOrder = createAsyncThunk(
    "order/updateOrder",
    async ({ id, orderData }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put(
                `/order/update/${id}`,
                orderData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to update order"
                }
            );
        }
    }
);

// UPDATE ORDER STATUS
export const updateOrderStatus = createAsyncThunk(
    "order/updateOrderStatus",
    async ({ id, orderStatus, note }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put(
                `/order/status/${id}`,
                { orderStatus, note }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to update order status"
                }
            );
        }
    }
);

// UPDATE PAYMENT
export const updatePaymentStatus = createAsyncThunk(
    "order/updatePaymentStatus",
    async ({ id, paymentStatus, advanceAmount, paymentTerms }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put(
                `/order/payment/${id}`,
                { paymentStatus, advanceAmount, paymentTerms }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to update payment"
                }
            );
        }
    }
);

// SEND CUSTOMER EMAIL
export const sendOrderEmail = createAsyncThunk(
    "order/sendOrderEmail",
    async ({ id, emailType }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                `/order/send-email/${id}`,
                { emailType }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to send order email"
                }
            );
        }
    }
);
