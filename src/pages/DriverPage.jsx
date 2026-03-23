import { useEffect, useState } from "react";
import AuthHeader from "../components/header/AuthHeader";
import NoAuthHeader from "../components/header/NoAuthHeader";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageTransition from "../components/page-transition/PageTransition";

function DriverPage(){
    const auth = useSelector((state) => state.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
            switch (auth.isAuthenticated) {
                case true:
                        navigate('/driver-home');
                    break;
                 case false:
                        navigate('/driver-login');
                    break;
                default:
                    break;
            }
    }, [])

    const [rideData, setRideData] = useState({
        source:"",
        destination:""
    })

    const handleChange = (e) => {
        setRideData({...rideData, [e.target.name]: e.target.value})
    }

    const handleFindRides = async (rideData) => {
        if(auth.isAuthenticated) {
        const resp =  await AuthService.findRides(rideData)
               if(resp.data.statusCode === "200" && resp.data != null){
                dispatch(findRidesSuccess({
                    source: rideData.source,
                    destination: rideData.destination,
                    rides: resp.data.rides
                }))
                    navigate('/BookRide');
                }
            } else {
                navigate('/login');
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

export default DriverPage