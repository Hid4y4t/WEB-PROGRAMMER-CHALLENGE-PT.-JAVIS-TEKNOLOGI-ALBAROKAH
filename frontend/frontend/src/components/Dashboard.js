import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [name, setName] = useState('');
    const [expire, setExpire] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const refreshToken = async () => {
            try {
                const response = await axios.get('http://localhost:5000/token');
                const accessToken = response.data.accessToken;
                const decoded = jwtDecode(accessToken);
                console.log(decoded);
                setName(decoded.name);
                setExpire(decoded.exp);
            } catch (error) {
                if (error.response) {
                    navigate("/");
                }
            }
        };

        refreshToken();
    }, [navigate]); 

    const axiosJWT = axios.create();

    axiosJWT.interceptors.request.use(async (config) => {
        const currentDate = new Date();
        if (expire * 1000 < currentDate.getTime()) {
            const response = await axiosJWT.get('http://localhost:5000/token');
            const accessToken = response.data.accessToken;
            config.headers.Authorization = `Bearer ${accessToken}`;
            const decoded = jwtDecode(accessToken);
            console.log(decoded);
            setName(decoded.name);
            setExpire(decoded.exp);
        }
        return config;
    }, (error) => {
        return Promise.reject(error);
    });

    return (
        <div className="container mt-5">
            <h1>Selamat Datang Kembali {name}</h1>
        </div>
    );
};

export default Dashboard;