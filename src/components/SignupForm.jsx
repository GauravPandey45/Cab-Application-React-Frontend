import { useState } from "react";

function SignupForm({onSignUp}) {

  const [signupdata, setsignupdata] = useState({
    name: "",
    phone: "",
    email: "",
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setsignupdata({...signupdata,[e.target.name] : e.target.value});
  } 

  const handleSubmit = (e) => {
    e.preventDefault()
    onSignUp(signupdata);
    
  }  
  
  return (
    <div className="w-96 h-3/4 text-center items-center bg-white border-2 border-gray-600 rounded-xl p-4 mt-16 flex flex-col justify-center">
      <h1 className="text-lg font-bold mb-10">User Registration</h1>
        <input
        name="name"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="text" 
        value={signupdata.name}
        placeholder="Enter your name"
        onChange={handleChange} />
        <input 
        name="phone"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="text" 
        value={signupdata.phone}
        placeholder="Enter phone number"  
        onChange={handleChange}/>
        <input  
        name="email"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="email" 
        value={signupdata.email}
        placeholder="Enter email Id" 
        onChange={handleChange}/>
        <input  
        name="username"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="text" 
        value={signupdata.username}
        placeholder="Enter username" 
        onChange={handleChange} />
        <input 
        name="password"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="password" 
        value={signupdata.password}
        placeholder="Enter password" 
        onChange={handleChange} />
        <button 
        onClick={handleSubmit}
        className="w-1/4 h-12 rounded-lg font-semibold mt-12 border text-white bg-black">
          SignUp
        </button>
    </div>
  )
}

export default SignupForm
    