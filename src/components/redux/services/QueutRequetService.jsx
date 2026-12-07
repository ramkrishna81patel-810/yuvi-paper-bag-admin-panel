import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../config/axiosInstance";


export const getQueueRequests = createAsyncThunk(
    'quote/getQueueRequests',

    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get('/quote-request/getall');

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);

export const updateRequestQuote = createAsyncThunk(
    'quote/requestQuote',

    async (requestQuoteData, { rejectWithValue }) => {
        console.log("Request Quote Data:", requestQuoteData); // Debugging line to check the request quote data
        try {
            const response = await axiosInstance.post(`/quote-request/update/${requestQuoteData.id}`,
                requestQuoteData);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);

export const addQuote = createAsyncThunk(
    'quote/addQuote',

    async (QuoteData, { rejectWithValue }) => {
        console.log("Request Quote Data:", QuoteData); // Debugging line to check the request quote data
        try {
            const response = await axiosInstance.post('/quote/add', QuoteData);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);


export const getAllQuotes = createAsyncThunk(
    'quote/getAllQuotes',

    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get('/quote/getall');

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);


export const sendQuote = createAsyncThunk(
    "admin/sendQuote",
    async (quoteId, { rejectWithValue }) => {
        const quoteData = {
            frontendUrl: window.location.origin
        };
        try {
            const response = await axiosInstance.post(
                `/quote/send/${quoteId}`
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to send quotation"
                }
            );
        }
    }
);



export const getQuotes = createAsyncThunk(
    'quote/getQuotes',

    async (token, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/quote/public/${token}`);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);


export const selectEmailReponseAction = createAsyncThunk(
    "admin/selectEmailReponseAction",
    async ({ selectedAction, token }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                `/quote/${selectedAction}/${token}`
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || {
                    message: "Unable to submit quotation response"
                }
            );
        }
    }
);