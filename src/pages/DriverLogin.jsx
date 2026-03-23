import { useDispatch } from "react-redux";
import DriverLoginForm from "../components/DriverLoginForm" 
import AuthService from "../services/AuthService"
import {useNavigate} from "react-router-dom";
import { loginSucess, logout } from "../features/authSlice";
import NoAuthHeader from "../components/header/NoAuthHeader";
import PageTransition from "../components/page-transition/PageTransition";

function DriverLogin(){

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async(data) => {
       const resp =  await AuthService.driverLogin(data);
       const statusCode = resp.data.statusCode;
       switch (statusCode) {
               case "200":
                   const {user, token, role} = resp.data.response;
                    localStorage.setItem("user",user);
                    localStorage.setItem("token",token);
                    localStorage.setItem("role",role);
                   dispatch(loginSucess({user, token, role}))
                   navigate('/');
                   break;
               case "901":
                   dispatch(logout())
                   navigate('/driver-login');
                   break;
               case "902":
                   dispatch(logout())
                   navigate('/driver-signup');
                    break;
               default:
                   break;
              }
    }
    return(
        <PageTransition>
        <NoAuthHeader />
        <div className="w-full flex justify-center items-center h-screen">
            <DriverLoginForm onlogin={handleLogin}/>
        </div>
        </PageTransition>
    )
}

export default DriverLogin