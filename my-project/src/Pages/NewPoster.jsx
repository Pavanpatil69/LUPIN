import React from 'react'
import happy from '../assets/img/birthday-greeting.png'
// import { Link, useLocation } from 'react-router-dom';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const NewPoster = () => {

    const navigate = useNavigate()
    const uin = JSON.parse(localStorage.getItem("editingDoctor"))?.uin;
    const image = localStorage.getItem(`doctorImage_${uin}`);
    const rotate = parseInt(localStorage.getItem(`doctorRotate_${uin}`)) || 0;
    const flip = localStorage.getItem(`doctorFlip_${uin}`) === "true";

    const handleSubmit = () => {
        const storedDoctor = JSON.parse(localStorage.getItem("editingDoctor"));

        if (!storedDoctor) {
            toast.error("No doctor selected!");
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

        // dashboardData update
        const oldData = JSON.parse(localStorage.getItem("dashboardData")) || [];
        const updatedData = oldData.some(d => d.uin === doctorWithImage.uin)
            ? oldData.map(d => d.uin === doctorWithImage.uin ? doctorWithImage : d)
            : [...oldData, doctorWithImage];

        localStorage.setItem("dashboardData", JSON.stringify(updatedData));

        // latestDoctor save
        localStorage.setItem("latestDoctor", JSON.stringify(doctorWithImage));

        toast.success("Doctor Details Submitted");
        navigate("/final");
    };


    return (
        // <div className="mx-auto p-10 bg-gray-50 rounded-2xl shadow-lg">
        <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 md:p-10 bg-gray-50 rounded-2xl shadow-lg">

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
                            top: "25.5%",
                            left: "49.6%",
                            transform: `
                translateX(-50%)   
              `,
                            width: "840px",
                            height: "830px"
                        }}
                    />
                )}
            </div>

            <div className="flex justify-between mt-10">
                <button
                    className="px-4 py-2 font-sm bg-blue-600 rounded-2xl text-white ml-30 hover:bg-blue-800 hover:font-semibold"
                    onClick={() => navigate('/photo')}
                >
                    Previous
                </button>

                <button
                    className="px-6 py-2 font-sm bg-blue-600 rounded-2xl text-white mr-30 hover:bg-blue-800 hover:font-semibold"
                    onClick={handleSubmit}
                >
                    Submit
                </button>
            </div>
        </div>
    )
}

export default NewPoster
