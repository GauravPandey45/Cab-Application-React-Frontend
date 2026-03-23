import { useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginForm({onlogin}) {

    const navigate = useNavigate();
    const [logindata, setlogindata] = useState()

    const handleChange = (e) => {
        setlogindata({...logindata, [e.target.name] : e.target.value})

    }
    const handleLogin = (e) => {
        e.preventDefault()
        onlogin(logindata);
    }  
  
  return (
    <div className="w-96 h-2/3 text-center items-center bg-white border-2 border-gray-600 rounded-xl p-4 mt-3 flex flex-col justify-center">
      <h1 className="text-lg font-bold mb-10">User Login</h1>
        <input 
        type="text"
        name="username" 
        placeholder="Enter username" 
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        onChange={handleChange} />
        <input 
        type="password" 
        name="password"
        placeholder="Enter password" 
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        onChange={handleChange} />
        <button 
        onClick={handleLogin}
        className="w-1/4 h-11 rounded-lg font-semibold mt-16 border text-white bg-black"
        >
         Login
        </button>
      <div className=" bg-white m-4 flex flex-row justify-center items-center">
        <h1 className="text-xs items-center font-bold m-2">Need an acount?</h1>
        <button  
        className="w-16 h-6 rounded-lg font-medium text-sm text-white bg-black"
        onClick={() => navigate("/signup")}
        >
         SignUp
        </button>
      </div>
    </div>
  )
}

export default LoginForm