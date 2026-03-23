import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice"
import rideReducer from "../features/rideSlice"

export const store = configureStore({
    reducer:{
        auth: authReducer,
        ride: rideReducer,
    },
});