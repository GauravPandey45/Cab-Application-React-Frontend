import NoAuthHeader from "../components/header/NoAuthHeader";
import DriverSignupForm from "../components/DriverSignupForm";
import AuthService from "../services/AuthService";
import {useNavigate} from "react-router-dom";
import PageTransition from "../components/page-transition/PageTransition";


function DriverSignup(){

    const navigate = useNavigate();


    const handleSignup = async (data) => {
        const resp = await AuthService.driverSignUp(data)
        if(resp.data.statusCode === "200"){
            navigate("/driver-login")
        }                          
    }
    return(
        <PageTransition>
        <NoAuthHeader />
        <div className="w-full flex justify-center items-center h-screen">
            <DriverSignupForm onSignUp={handleSignup} />
        </div>
        </PageTransition>
    )
}

export default DriverSignup