import { useEffect, useState } from "react";
import AuthHeader from "../components/header/AuthHeader";
import NoAuthHeader from "../components/header/NoAuthHeader";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageTransition from "../components/page-transition/PageTransition";
import RideService from "../services/RideService";
import { findRideSuccess } from "../features/rideSlice";

function Home(){
    const auth = useSelector((state) => state.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
    if (!auth.isAuthenticated && auth.role === "ROLE_CUSTOMER") {
        navigate('/login');
    } else if (!auth.isAuthenticated && auth.role === "ROLE_DRIVER") {
        navigate('/driver-login');
    } else if (auth.isAuthenticated) {
        navigate('/');
    }
}, [auth.isAuthenticated, auth.role]);

    const [rideData, setRideData] = useState({
        username: "",
        source:"",
        destination:""
    })

    const handleChange = (e) => {
        const username = auth.user;
        setRideData({...rideData, username, [e.target.name]: e.target.value})
    }

    const handleFindRides = async (e) => {
        e.preventDefault();
        const token = auth.token;
        const resp =  await RideService.findRides(rideData, token)
        const statusCode = resp.data.statusCode;
        switch (statusCode) {
            case "200":
                    if(resp.data != null){
                    const {source, destination} = rideData;
                    const {tripDistance, tripDuration, rides, geometry} = resp.data.response;
                    localStorage.setItem("tripDistance", tripDistance);
                    localStorage.setItem("tripDuration", tripDuration);
                    localStorage.setItem("rides", JSON.stringify(rides));
                    localStorage.setItem("geometry", geometry);
                    dispatch(findRideSuccess({source, destination, tripDistance, tripDuration, rides, geometry}))
                    navigate('/book-ride');
                }
                    break;
            case "903":
                    navigate('/book-ride');
                    break;
            case "904":
                    navigate('/');
                    break;
            case "999":
                    navigate('/');
                    break;
            default:
                    break;
        }
    }

    return(
        <PageTransition>
        {auth.isAuthenticated ? <AuthHeader authUser={auth.user} /> : <NoAuthHeader />}
        <div className="w-full flex justify-center items-center gap-12 h-screen">
            <div className="w-1/3 h-3/4 rounded-xl justify-center items-center mt-16">
                <h1 className="w-full text-4xl font-bold mx-24 my-12">Find Your Ride</h1>
                <div className="w-full">
                    <form 
                    onSubmit={handleFindRides}
                    className="flex flex-col justify-center gap-4 items-center mt-4">
                        <input 
                        className="w-3/4 h-12  px-2 mt-2 border border-black bg-gray-100 rounded-lg"
                        name="source"
                        type="text" 
                        placeholder="Enter Source"
                        onChange={handleChange}/>
                        <input
                        className="w-3/4 h-12 px-2 mt-2 border border-black  bg-gray-100 rounded-lg"
                        name="destination"
                        type="text"
                        placeholder="Enter Destination" 
                        onChange={handleChange}/>
                        <button
                        type="submit" 
                        className="w-1/4 h-11 rounded-lg font-semibold border mt-6 mr-56 text-white bg-black"
                        >Find Rides</button>
                    </form>
                </div>
            </div>
            <div className="w-2/4 h-4/5 rounded-xl flex justify-center items-center mt-16">
                <img src="Home.png" className="w-full h-full object-fill rounded-xl"/>
            </div>
            
        </div>
        </PageTransition>
    )
}

export default Home