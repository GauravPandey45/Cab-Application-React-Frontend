import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    source: null,
    destination: null,
    rides:[],
    geometry:null,
    tripDistance: null,
    tripDuration: null,
    rideId:null,
    inRide: false
}

const rideSlice = createSlice({
    name:"ride",
    initialState,
    reducers: {
        findRideSuccess: (state, action) => {
            state.source = action.payload.source;
            state.destination = action.payload.destination;
            state.tripDistance = action.payload.tripDistance;
            state.tripDuration = action.payload.tripDuration;
            state.rides = action.payload.rides;
            state.geometry = action.payload.geometry;
        },
        bookRideSuccess: (state, actions) => {
            state.rideId = actions.payload.rideId;
            state.inRide = true;
        },
        cancelRideSuccess: (state) => {
            state.source = null;
            state.destination = null;
            state.rideId = null;
            state.inRide = false;
        }
    }
})

export const {findRideSuccess, bookRideSuccess, cancelRideSuccess} = rideSlice.actions;
export default rideSlice.reducer;