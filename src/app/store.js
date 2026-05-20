import { configureStore } from "@reduxjs/toolkit";
import appReducer from "../slices/AppSlice";
import authReducer from "../slices/authSlice";




export const store = configureStore({
    reducer: {
       app: appReducer,
       auth: authReducer
    },
});










