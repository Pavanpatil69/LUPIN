import React from 'react'
import happy from '../assets/img/birthday-greeting.png'
// import { Link, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Poster = () => {
  const image = localStorage.getItem("doctorImage");
  const rotate = parseInt(localStorage.getItem("doctorRotate")) || 0;
  const flip = localStorage.getItem("doctorFlip") === "true";

  const submited = () => {
    // console.log("clicked")
    toast.success("This", {
      position: "top-center",
    });
  }

  return (
    <div className="mx-auto p-10 bg-gray-50 rounded-2xl shadow-lg w-full md:w-[1400px]">
      <div className="text-3xl font-medium text-center text-black">
        Poster Preview
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
      </div>

      <div className="relative flex justify-center mt-10">

        <img src={happy} alt="Poster" className="w-[100%] h-[100%] rounded-2xl shadow" />

        {image && (
          <img
            src={image}
            alt="Doctor"
            className="absolute object-cover rounded-full border-2 border-white shadow-lg "
            style={{
              top: "30%",
              left: "50%",
              transform: `
                translateX(-50%)   
                rotate(${rotate}deg)
                scaleX(${flip ? -1 : 1})
              `,
              width: "600px",
              height: "600px"
            }}
          />
        )}
      </div>

      <div className="flex justify-between mt-10">
        <Link
          to='/photo'
          className="px-4 py-2 font-sm bg-blue-600 rounded-2xl text-white ml-30 hover:bg-blue-800 hover:font-semibold"
        >
          Previous
        </Link>

        <button
          className="px-6 py-2 font-sm bg-blue-600 rounded-2xl text-white mr-30 hover:bg-blue-800 hover:font-semibold"
          onClick={submited}
        >
          Submit
        </button>

      </div>
    </div>
  )
}

export default Poster;
