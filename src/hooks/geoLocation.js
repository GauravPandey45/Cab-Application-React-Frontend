import { useState, useEffect } from "react" 

const geoLocation = (watch = false) =>{
    const [location, setLocation] = useState({
        latitude: null,
        longitude: null,
        error: null,
    });

    useEffect(() => {
        if(!navigator.geolocation){
            setLocation((prev) => ({...prev,
                error: "GeoLocation is not supported"
            }));
            return;
        }

        if(watch){
            const watcher = navigator.geolocation.watchPosition(
                (position) => {
                    setLocation({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        error: null
                    });
                },
                (error) => {
                    setLocation((prev) => ({...prev,
                        error: error.message
                    }));
                },
                {enableHighAccuracy: true}
            );

            return () => navigator.geolocation.clearWatch(watcher);
        }
        else{
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        error: null
                    });
                },
                (error) => {
                    setLocation((prev) => ({...prev,
                        error: error.message
                    }));
                }
            );
        }

    },[watch]);

    return location;
}

export default geoLocation;