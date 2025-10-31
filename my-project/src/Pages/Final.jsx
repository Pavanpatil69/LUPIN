// src/Pages/Final.jsx
import React, { useRef, useEffect, useState } from "react";
import poster from "../assets/img/birthday-greeting.png";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import { FiDownload } from "react-icons/fi";
import { MdDashboard } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import jsPDF from "jspdf";
import { queryDoctorByUin } from "../Component/DoctorApi";
import Loader from "../Component/Loader";

const Final = () => {
    const navigate = useNavigate();
    const posterRef = useRef(null);
    const [loading, setLoading] = useState(true)
    const [finalDoctor, setFinalDoctor] = useState(null);

    useEffect(() => {
        const fetchDoctorByUin = async () => {
            try {
                const editingDoctor = JSON.parse(localStorage.getItem("editingDoctor"));
                if (!editingDoctor || !editingDoctor.uin) {
                    console.error("No doctor UIN found");
                    return;
                }

                try {
                    const res = await queryDoctorByUin(editingDoctor.uin);
                    if (res.data.length > 0) {
                        setFinalDoctor(res.data[0]);
                        return;
                    }
                } catch (err) {
                    console.warn("Server query failed, using local editingDoctor", err);
                }

                setFinalDoctor(editingDoctor);
            } catch (error) {
                console.error("Error fetching doctor by UIN:", error);
            }
        };

        fetchDoctorByUin();
    }, []);

    const handleDownload = () => {
        if (posterRef.current) {
            html2canvas(posterRef.current, { useCORS: true, scale: 4 })
                .then((canvas) => {
                    const link = document.createElement("a");
                    link.href = canvas.toDataURL("image/png");
                    link.download = "poster-background.png";
                    link.click();

                    const imgData = canvas.toDataURL("image/png");
                    const pdf = new jsPDF({
                        orientation: "portrait",
                        unit: "px",
                        format: [canvas.width, canvas.height],
                    });
                    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
                    pdf.save("poster.pdf");
                })
                .catch((err) => console.log("Error generating canvas:", err));
        }
    };

    //     const Adding = () => {
    //         // localStorage.removeItem("editingDoctor");
    //         state = {{ newDoctor: true }
    //     }
    //     navigate("/doctor/:id");
    // };

    const Adding = () => {
        navigate("/doctor/:id", { state: { newDoctor: true } });
    };

    setTimeout(() => {
        setLoading(false)
    }, 400);

    return (
        <div className="mx-4 sm:mx-6 md:mx-auto p-6 md:p-10 bg-gray-100 rounded-2xl shadow-lg">
            <div className="text-2xl sm:text-3xl font-medium text-center text-black">
                {loading && <Loader />}
                Doctor's Details
                <div className="w-60 sm:w-70 h-[2px] bg-gray-500 mx-auto mt-1"></div>
                <div className="w-60 sm:w-70 h-[2px] bg-gray-500 mx-auto mt-0.5"></div>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-16 mt-12">
                <div ref={posterRef} className="relative w-full sm:w-80 md:w-1/3">
                    <img
                        src={poster}
                        alt="Poster Background"
                        className="w-full h-auto rounded-xl shadow"
                    />

                    {finalDoctor?.doctorImage ? (
                        <img
                            src={finalDoctor.doctorImage}
                            alt="Doctor"
                            className="absolute object-cover rounded-full shadow-lg"
                            style={{
                                top: "25%",
                                left: "50%",
                                transform: `translateX(-50%)`,
                                width: "65%",
                                height: "auto",
                                aspectRatio: "1 / 1",
                            }}
                        />
                    ) : (
                        <div
                            className="absolute flex items-center justify-center rounded-full shadow-lg bg-gray-200 text-gray-600 text-sm"
                            style={{
                                top: "25%",
                                left: "50%",
                                transform: `translateX(-50%)`,
                                width: "65%",
                                height: "auto",
                                aspectRatio: "1 / 1",
                            }}
                        >
                            No Image
                        </div>
                    )}
                </div>

                {finalDoctor && (
                    <div className="flex flex-col gap-3 md:gap-6 mb-10 rounded-xl p-4 sm:p-6 w-full sm:w-80 md:w-[300px] text-sm sm:text-base">
                        <p>
                            <strong>Doctor Name:</strong> {finalDoctor.doctorName}
                        </p>
                        <p>
                            <strong>UIN:</strong> {finalDoctor.uin}
                        </p>
                        <p>
                            <strong>City:</strong> {finalDoctor.city}
                        </p>
                        <p>
                            <strong>Qualification:</strong> {finalDoctor.qualification}
                        </p>
                        <p>
                            <strong>Speciality:</strong> {finalDoctor.speciality}
                        </p>
                        <p>
                            <strong>Mobile:</strong> {finalDoctor.mobile}
                        </p>
                        <p>
                            <strong>Gender:</strong> {finalDoctor.gender}
                        </p>
                        <p>
                            <strong>Date:</strong> {finalDoctor.date}
                        </p>
                        <p>
                            <strong>Anniversary:</strong> {finalDoctor.anniversaryDate}
                        </p>
                    </div>
                )}
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center mt-10 gap-4 md:gap-6 lg:gap-8 font-bold w-full">
                <button
                    className="flex items-center justify-center gap-2 w-full md:w-auto px-4 py-3 bg-blue-600 rounded-xl text-white hover:bg-blue-800 hover:font-semibold transition"
                    onClick={Adding}
                >
                    <FaUserPlus size={20} /> Add New Doctor
                </button>

                <button
                    className="flex items-center justify-center gap-2 w-full md:w-auto px-4 sm:px-6 py-3 bg-blue-600 rounded-xl text-white hover:bg-blue-800 hover:font-semibold transition"
                    onClick={handleDownload}
                >
                    <FiDownload size={20} /> Download
                </button>

                <button
                    className="flex items-center justify-center gap-2 w-full md:w-auto px-4 sm:px-6 py-3 bg-blue-600 rounded-xl text-white hover:bg-blue-800 hover:font-semibold transition"
                    onClick={() => navigate("/dashboard")}
                >
                    <MdDashboard size={20} /> Dashboard
                </button>
            </div>
        </div>
    );
};

export default Final;
