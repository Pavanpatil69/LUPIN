import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../Component/Loader';
import AnimatedBG from '../Component/AnimatedBG';

const NotFound = () => {
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const timer = setTimeout(() => setLoading(false), 1000); 
    //     return () => clearTimeout(timer);
    // }, []);

    setTimeout(() => {
        setLoading(false)
    }, 800);

    if (loading) return <Loader />;

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center ">
            <AnimatedBG />

            <div className="z-10">
                <h1 className=" text-6xl font-bold text-white mb-4 ">404</h1>
                <p className="text-xl text-red-600 mb-7 font-semibold">
                    Oops! This page does not exist!
                </p>
                <Link
                    to="/home"
                    className=" px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition font-semibold"
                >
                    Go Back Home
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
