import React, {useContext, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import axios from "axios";
import axiosInstance from "../AxiosInstance";


const Dashboard = () => {
    const {setisLoggedIn} = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchprotectedData = async () => {
            try{
                const response = await axiosInstance.get('/protected-view/')
                console.log('Success', response.data)
            }catch(error){
                console.error('Error in fetching data!', error)
            }
        }
        fetchprotectedData
    }, [])
    const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setisLoggedIn(false);
    navigate("/");
    };

    return (
        <>
        <div className="dashboard">
            <h1 className="text-light">Dashboard</h1>

            <button className="logout-button" onClick={handleLogout}> LOGOUT </button>
        </div>
        </>
    );
};

export default Dashboard;
