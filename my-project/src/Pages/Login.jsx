import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import Loader from '../Component/Loader';
import AnimatedBG from '../Component/AnimatedBG';
import { CiLogin } from "react-icons/ci";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// import Message from '../Component/Message';

const Login = () => {
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    // const [message, setMessage] = useState(false);
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleclick = () => {

        if (!code) {
            Swal.fire({
                icon: "info",
                text: "Enter The Code !",
                timer: 2000,
                timerProgressBar: true
            })
        } else if (!password) {
            Swal.fire({
                icon: "info",
                text: "Enter The Pass !",
                timer: 2000,
                timerProgressBar: true
            })
        }
        else if (code === "8200059953" && password === "Pavan") {
            // setMessage(true)
            setLoading(true)
            setTimeout(() => {
                localStorage.setItem("Authentication", "true");
                navigate("/home");
                Swal.fire({
                    icon: "success",
                    text: "Login Successfull !",
                    timer: 1000,
                    timerProgressBar: true
                })
            }, 500);
        } else {
            Swal.fire({
                icon: "error",
                text: "Invalid Code and Pass !",
                timer: 2000,
                timerProgressBar: true
            })
        }
    }

    setTimeout(() => {
        setLoading(false)
    }, 500);

    if (loading) return <Loader />

    return (
        // <div className="flex justify-center items-center min-h-screen 
        // bg-[url('https://images.unsplash.com/photo-1503264116251-35a269479413')]
        // bg-cover bg-center h-screen w-full
        // px-4 sm:px-6 md:px-12 lg:px-24">

        <div className="flex justify-center items-center min-h-screen  h-screen w-full
        px-4 sm:px-6 md:px-12 lg:px-24">

            {/* {message && <Message />} */}

            {/* <div className="relative min-h-screen flex items-center justify-center">
            <AnimatedBG />
            <div className="relative z-10 bg-gray-200 p-8 sm:p-10 w-full max-w-md rounded-2xl shadow-2xl text-center backdrop-blur-sm bg-opacity-80"> */}

            <div className="bg-gray-200 p-6 sm:p-8 md:p-10 w-full max-w-md rounded-3xl shadow-2xl text-center">

                <img
                    src="https://imagicahealth.live/mindvision/images/logo.png"
                    alt="Logo"
                    className="w-40 sm:w-48 md:w-56 h-12 sm:h-14 md:h-16 mx-auto mb-6 sm:mb-8 object-contain"
                />

                <input
                    type="number"
                    placeholder="Enter Employee Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                    className="w-full p-3 bg-gray-50 rounded-xl border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition placeholder-gray-400 mb-4 font-poppins "
                />

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 shadow-sm transition placeholder-gray-400 mb-6 font-poppins pr-10"
                    />
                    <span
                        className="absolute right-4 top-4 cursor-pointer text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}  
                    >
                        {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </span>
                </div>

                <button
                    className="flex flex-row justify-center items-center text-center mx-auto gap-2 w-full sm:w-auto bg-blue-600 text-white px-4 sm:px-7 py-2 sm:py-2 mt-4 rounded-xl text-xl font-semibold sm:text-xl hover:bg-blue-800 transition"
                    onClick={handleclick}
                >
                    Login <CiLogin size={24} className='mt-1' />
                </button>

            </div>
        </div>

    )
}

export default Login;
