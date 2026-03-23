import React from "react";
import config from "./config.js"
import ApiClient from "./ApiClient";


function AuthService() {

    const userSignUp = async (data) => {
       const resp = await ApiClient.post(config.USER_SIGNUP_URL,data)
         console.log(resp)
         return resp;
    }

    const userLogin = async (data) => {
       const resp = await ApiClient.post(config.USER_LOGIN_URL,data)
       console.log(resp)
       return resp;
    }

    const driverSignUp = async (data) => {
       const resp = await ApiClient.post(config.DRIVER_SIGNUP_URL,data)
         console.log(resp)
         return resp;
    }

    const driverLogin = async (data) => {
       const resp = await ApiClient.post(config.DRIVER_LOGIN_URL,data)
       console.log(resp)
       return resp;
    }

    return {userSignUp,userLogin,driverSignUp,driverLogin};
    
  
}

export default AuthService();