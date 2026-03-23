import NoAuthHeader from "../components/header/NoAuthHeader";
import SignupForm from "../components/SignupForm";
import AuthService from "../services/AuthService";
import {useNavigate} from "react-router-dom";
import PageTransition from "../components/page-transition/PageTransition";
import { useDispatch } from "react-redux";
import { signupSuccess } from "../features/authSlice";


function Signup(){

    const navigate = useNavigate();
    const dispatch = useDispatch();


    const handleSignup = async (data) => {
        const resp = await AuthService.userSignUp(data)
        if(resp.data.statusCode === "200"){
            dispatch(signupSuccess())
            navigate("/login")
        }                          
    }
    return(
        <PageTransition>
        <NoAuthHeader />
        <div className="w-full flex justify-center items-center h-screen">
            <SignupForm onSignUp={handleSignup} />
        </div>
        </PageTransition>
    )
}

export default Signup