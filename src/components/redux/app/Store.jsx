
import { configureStore } from "@reduxjs/toolkit";

import appReducer from '../feature/CreateSlice'

const store = configureStore({
    reducer: {
        adminData: appReducer,
    },
});

export default store;
