import { Routes, Route, useLocation } from 'react-router-dom'
import Home from '../pages/Home'
import Signup from '../pages/Signup'
import DriverSignup from '../pages/DriverSignup'
import Login from '../pages/Login'
import DriverLogin from '../pages/DriverLogin'
import BookRide from '../pages/BookRide'
import { AnimatePresence } from 'framer-motion';
import OnGoingRide from '../pages/OnGoingRide'

function AppRoutes() {

  const location = useLocation();
  
  return (
        <AnimatePresence mode='wait' initial={false} >
          <Routes location={location} key={location.pathname}>
            <Route path='/' element={<Home />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/login' element={<Login />} />
            <Route path='/driver-signup' element={<DriverSignup />} />
            <Route path='/driver-login' element={<DriverLogin />} />
            <Route path='/book-ride' element={<BookRide />} />
            <Route path='/ride' element={<OnGoingRide />} />
          </Routes>
         </AnimatePresence> 
  )
}

export default AppRoutes