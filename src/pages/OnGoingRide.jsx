import { useState } from "react";
import { cancelRideSuccess } from "../features/rideSlice";
import { useDispatch, useSelector } from "react-redux";
import RideService from "../services/RideService";
import MapView from "../components/map-view/MapView";
import PageTransition from "../components/page-transition/PageTransition";
import AuthHeader from "../components/header/AuthHeader";
import NoAuthHeader from "../components/header/NoAuthHeader";

function OnGoingRide(){
    const auth = useSelector(state => state.auth);
    const rideState  = useSelector(state => state.ride);
    const dispatch = useDispatch();

    const handleCancelRide = async() => {
        const token = auth.token;
        const resp =  await RideService.cancelRide(rideState.rideId, token)
               if(resp.data.statusCode === "200" && resp.data != null){
                    dispatch(cancelRideSuccess())
                    navigate('/');
                }
        
    }

    return(
        
        <PageTransition>
        {auth.isAuthenticated ? <AuthHeader authUser={auth.user} /> : <NoAuthHeader />}
        <div className="w-full flex justify-center items-center gap-12 h-screen">
            <div className="w-1/3 h-3/4 rounded-xl justify-center items-center mt-16">
                <h1 className="w-full text-4xl font-bold mx-24 my-12">On Going Ride</h1>
                <div className="w-full">
                        <button
                        className="w-1/4 h-11 rounded-lg font-semibold border mt-6 mr-56 text-white bg-black"
                        onClick={handleCancelRide}
                        >Cancel Ride</button>
                </div>
            </div>
            <div className="w-2/4 h-5/6 rounded-xl flex justify-center items-center mt-20 ml-12">
            <MapView route={rideState.routes}/>
        </div>
        </div>
        </PageTransition>
    )
}

export default OnGoingRide