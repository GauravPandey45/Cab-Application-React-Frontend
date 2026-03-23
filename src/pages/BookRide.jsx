        import { useState, useId, useEffect } from "react"
        import RidesCard from "../components/RidesCard"
        import { useDispatch, useSelector } from "react-redux";
        import PageTransition from "../components/page-transition/PageTransition";
        import AuthHeader from "../components/header/AuthHeader";
        import MapView from "../components/map-view/MapView";
        import RideService from "../services/RideService";
        import { bookRideSuccess} from "../features/rideSlice";
        import { useNavigate } from "react-router-dom";
        import polyline from "@mapbox/polyline";


        function BookRide() {

        const auth = useSelector((state) => state.auth)
        const rideState = useSelector((state) => state.ride)
        const dispatch = useDispatch();
        const [rides,setRides] = useState([]);
        const navigate = useNavigate();
        const [selectedRide,setSelectedRide] = useState({
            source:"",
            destination:"",
            ride:null
        });

        const geometry = rideState.geometry;
        const mapRoutes = polyline.decode(geometry);
        console.log(mapRoutes);

        useEffect(() => {
        setRides(JSON.parse(localStorage.getItem("rides")) || []);
        console.log(rides);
        },[])

        const handleRideBook = async(e) => {
        e.preventDefault();
        if(!selectedRide?.ride){
            alert("Please select a ride");
            return;
        }
        const token = auth.token;
        const resp =  await RideService.bookRide(selectedRide, token)
        const statusCode = resp.data.statusCode;
                switch (statusCode) {
                    case "200":
                        if(resp.data != null){
                        const {rideId} = resp.data.response;
                        localStorage.setItem("rideId", rideId);
                        dispatch(bookRideSuccess({rideId}))
                        navigate('/ride');
                    }
                        break;
                    case "999":
                        navigate('/book-ride');
                        break;
                    default:
                        break;
                }

        }

        return (
        <PageTransition>
        <AuthHeader authUser={auth.user} />
        <div className="w-full h-screen flex flex-row justify-center items-center gap-16">
        <div className="w-2/6 h-5/6 text-center mt-20 bg-white border-2 border-gray-600 rounded-xl flex flex-col">
            <h1 className="text-2xl font-bold m-3">Book Your Ride</h1>
                <div className="flex flex-col justify-center items-center gap-4">
                    {Array.isArray(rides) && rides.length > 0 ? (
        rides.map((rideData) => (
            <div
                key={rideData.driverId}
                onClick={()=> setSelectedRide({source: rideState.source, destination: rideState.destination, ride:rideData})}
                className={`cursor-pointer  border border-hidden rounded-lg p-1
                    ${selectedRide?.ride?.driverId===rideData.driverId?
                        " bg-black"
                        :""}`}
            >
            <RidesCard
                    Type={rideData.type}
                    AcType={rideData.acType}
                    Duration={rideData.pickupDuration}
                    Fare={rideData.fare}
                />
            </div>
        ))
        ) : (
        <h1 className="text-lg font-semibold m-4">No rides found</h1>
        )}
                </div>
                <div className=" w-full h-screen flex flex-col justify-end align-baseline items-center mb-4">
                    <button
                        onClick={handleRideBook}
                        className="w-72 h-12 rounded-xl font-semibold bg-black text-white"
                        >Book Ride
                    </button>
                </div>
        </div>
        <div className="w-2/4 h-5/6 rounded-xl flex justify-center items-center mt-20 ml-12">
            <MapView route={mapRoutes}/>
        </div>
        </div>
        </PageTransition>
        )
        }

        export default BookRide