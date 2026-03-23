import { useDispatch } from "react-redux";
import LoginForm from "../components/LoginForm"
import AuthService from "../services/AuthService"
import {useNavigate} from "react-router-dom";
import { loginSucess, logout } from "../features/authSlice";
import NoAuthHeader from "../components/header/NoAuthHeader";
import PageTransition from "../components/page-transition/PageTransition";

function Login(){

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async(data) => {
       const resp =  await AuthService.userLogin(data)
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
            localStorage.removeItem("token");
            dispatch(logout())
            navigate('/login');
            break;
        case "902":
            localStorage.removeItem("token");
            dispatch(logout())
            navigate('/signup');
             break;
        default:
            break;
       }
       
    }
    return(
        <PageTransition>
        <NoAuthHeader />
        <div className="w-full flex justify-center items-center h-screen">
            <LoginForm onlogin={handleLogin}/>
        </div>
        </PageTransition>
    )
}

export default Login