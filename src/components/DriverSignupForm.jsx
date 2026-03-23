import { useEffect, useState } from "react";
import geoLocation from "../hooks/geoLocation";

function DriverSignupForm({onSignUp}) {

  const [step, setStep] = useState(1);
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const {longitude, latitude, error} = geoLocation(false);

  const [signupdata, setsignupdata] = useState({
    driverName: "",
    phone: "",
    email: "",
    username: "",
    password: "",
    address: "",
    location:[],
    carDetails: {
      brand:"",
      model:"",
      type:"",
      acType:"",
      regNo:""
    }
  });

  useEffect(() => {
    if(latitude && longitude){
      setsignupdata(prev => ({
        ...prev,
        location:[longitude, latitude]
      }));
      console.log("Location set:", longitude, latitude);
    }
  },[longitude, latitude]);

  const handleChange = (e) => {
    setsignupdata({...signupdata,[e.target.name] : e.target.value});
  }
  
  const handleCarChange = (e) => {
    setsignupdata({...signupdata,
      carDetails:{
       ...signupdata.carDetails, [e.target.name] : e.target.value}});
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSignUp(signupdata);
    
  }  
  
  return (
    <div className="w-1/3 h-3/4 text-center bg-white border-2 border-gray-600 rounded-xl mt-10 flex justify-center flex-col
    items-center">
      {step === 1 && (
        <>
      <h1 className="text-xl font-bold m-6">Driver Registration</h1>
        <input
        name="driverName"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="text" 
        value={signupdata.driverName}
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
        <input 
        name="address"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="text" 
        value={signupdata.address}
        placeholder="Enter Address Details" 
        onChange={handleChange} />
        <button  
        className="w-1/4 h-12 rounded-lg font-semibold mt-8 border  text-white bg-black"
        onClick={nextStep} >
          Next
        </button>
        </>
      )}
      {step === 2 && (
        <>
        <h1 className="text-xl font-bold mb-6">Car Registration</h1>
        <input
        name="brand"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="text" 
        value={signupdata.carDetails.brand}
        placeholder="Enter Brand Name"
        onChange={handleCarChange} />
        <input 
        name="model"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="text" 
        value={signupdata.carDetails.model}
        placeholder="Enter Model Name"  
        onChange={handleCarChange}/>
        <input  
        name="type"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="text" 
        value={signupdata.carDetails.type}
        placeholder="Enter Car Type" 
        onChange={handleCarChange}/>
        <input  
        name="acType"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg"
        type="text" 
        value={signupdata.carDetails.acType}
        placeholder="Enter AC/Non-AC" 
        onChange={handleCarChange} />
        <input 
        name="regNo"
        className="w-3/4 h-10 px-2 mt-2 border border-black rounded-lg" 
        type="text" 
        value={signupdata.carDetails.regNo}
        placeholder="Enter Registration No" 
        onChange={handleCarChange} />
        <div className="w-full flex flex-row justify-center items-center gap-10">
        <button  
        className="w-1/4 h-12 rounded-lg font-semibold mt-8 border  text-white bg-black"
        onClick={prevStep} >
          Back
        </button>
        <button  
        className="w-1/4 h-12 rounded-lg font-semibold mt-8 border  text-white bg-black"
        onClick={handleSubmit} >
          Submit
        </button>
        </div>
        </>
      )}
    </div>
  )
}

export default DriverSignupForm
    