import React from "react";
import config from "./config.js";
import ApiClient from "./ApiClient";

function RideService() {

    const findRides = async (data, token) => {
        try {
            const resp = await ApiClient.post(
                config.FIND_RIDE_URL,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );
            console.log(resp)
            return resp;
        } catch (error) {
            console.log(error);
            throw error; // rethrow so caller can handle
        }
    }

    const bookRide = async (data, token) => {
        try {
            const resp = await ApiClient.post(
                config.BOOK_RIDE_URL,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );
            console.log(resp)
            return resp;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    const cancelRide = async (data, token) => {
        try {
            const resp = await ApiClient.post(
                config.CANCEL_RIDE_URL,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );
            console.log(resp)
            return resp;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    return { findRides, bookRide, cancelRide };
}

export default RideService();