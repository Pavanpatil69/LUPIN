import React, { useState } from 'react'
import happy from '../assets/img/birthday-greeting.png'
// import { Link, useLocation } from 'react-router-dom';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import Loader from "../Component/Loader";
import { FaCheck , FaArrowLeft } from "react-icons/fa";

const NewPost = () => {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const uin = JSON.parse(localStorage.getItem("editingDoctor"))?.uin;
    const image = localStorage.getItem(`doctorImage_${uin}`);
    const rotate = parseInt(localStorage.getItem(`doctorRotate_${uin}`)) || 0;
    const flip = localStorage.getItem(`doctorFlip_${uin}`) === "true";

    const handleSubmit = () => {
        setLoading(true);

        setTimeout(() => {

            try {

                const storedDoctor = JSON.parse(localStorage.getItem("editingDoctor"));

                if (!storedDoctor) {
                    Swal.fire({
                        icon: "error",
                        title: "No doctor selected",
                        text: "Please select a doctor before submitting."
                    });
                    setLoading(false);
                    return;
                }

                const doctorWithImage = {
                    ...storedDoctor,
                    doctorName: storedDoctor.doctorName.startsWith("Dr.")
                        ? storedDoctor.doctorName
                        : `Dr. ${storedDoctor.doctorName}`,
                    doctorImage: image,
                    doctorRotate: rotate,
                    doctorFlip: flip,
                    meName: "Test"
                };

                const oldData = JSON.parse(localStorage.getItem("dashboardData")) || [];
                const filteredData = oldData.filter(d => d.uin !== doctorWithImage.uin);
                const updatedData = [...filteredData, doctorWithImage];

                try {
                    localStorage.setItem("dashboardData", JSON.stringify(updatedData));
                } catch (e) {
                    if (e.name === "QuotaExceededError") {
                        console.error("localStorage full, cannot save dashboardData", e);
                        Swal.fire({
                            icon: "error",
                            title: "Storage Error",
                            text: "LocalStorage is full!"
                        });
                        setLoading(false);
                        return;
                    } else {
                        throw e;
                    }
                }

                localStorage.setItem("latestDoctor", JSON.stringify(doctorWithImage));

                Swal.fire({
                    // position: "top-end",
                    icon: "success",
                    title: "Doctor Details is Submitted",
                    showConfirmButton: false,
                    timer: 1500,
                    // width: 500, 
                    // padding: "0.2rem", 
                    timerProgressBar: true
                });

                navigate("/final");
            } catch (error) {
                console.error("Unexpected error in handleSubmit:", error);
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Something went wrong while submitting doctor details.",
                    timer: 2000,
                    timerProgressBar: true
                });
            } finally {
                setLoading(false);
            }
        }, 500);
    };

    return (
        // <div className="mx-auto p-10 bg-gray-50 rounded-2xl shadow-lg">
        <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 md:p-10 bg-gray-100 rounded-2xl shadow-lg">
            {loading && <Loader />}
            <div className="text-3xl font-medium text-center text-black">
                Poster Preview
                <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
                <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
            </div>

            <div className="relative flex justify-center mt-10">

                <img src={happy} alt="Poster" className="w-[100%] h-auto rounded-4xl shadow" />

                {image && (
                    <img
                        src={image}
                        alt="Doctor"
                        className="absolute object-cover rounded-full shadow-lg"
                        style={{
                            top: "24.6%",
                            left: "49.4%",
                            transform: `
                translateX(-50%)   
              `,
                            width: "65%",
                            height: "auto",
                            aspectRatio: "1 / 1"

                        }}
                    />
                )}

                {/* {image && (
                    <img
                        src={image}
                        alt="Doctor"
                        className="absolute object-cover rounded-full shadow-lg
                 w-2/3 sm:w-2/4 md:w-3/5 lg:w-4/6 lg:to-26%
                 top-[24%] left-1/2 
                 -translate-x-1/2"
                        style={{
                            aspectRatio: "1 / 1",
                        }}
                    />
                )} */}

            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between md:flex-row mt-8 gap-4">
                <button
                    className="flex items-center justify-center px-4 py-2 gap-2 font-sm w-full sm:w-auto bg-blue-600 rounded-2xl text-white md:ml-30 hover:bg-blue-800 hover:font-semibold"
                    onClick={() => navigate('/photo')}
                >
                       <FaArrowLeft size={20} /> Previous
                </button>

                <button
                    className="flex items-center justify-center px-6 py-2 font-sm gap-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white md:mr-30 hover:bg-blue-800 hover:font-semibold"
                    onClick={handleSubmit}
                >
                     Submit <FaCheck size={20} />
                </button>
            </div>
        </div>
    )
}

export default NewPost
