import { useEffect} from 'react'
import './App.css'
import AppRoutes from './routes/AppRoutes'
import { useDispatch } from 'react-redux'
import "leaflet/dist/leaflet.css";
import { loginSucess } from './features/authSlice';

function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
      if(token&&user&&role){
      dispatch(loginSucess({user,token,role}))
  }
  },[])
  
  return (
      <AppRoutes />
  )
}

export default App
