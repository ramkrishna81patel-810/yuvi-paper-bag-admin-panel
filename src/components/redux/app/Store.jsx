
import { configureStore } from "@reduxjs/toolkit";

import authReducer from '../feature/CreateSlice'

const store = configureStore({
    reducer: {
        auth: authReducer,
        products: authReducer,
    },
});

export default store;
