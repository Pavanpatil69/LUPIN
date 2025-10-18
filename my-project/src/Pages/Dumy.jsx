import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiRotateCw } from "react-icons/fi"; // Rotate
import { TbFlipHorizontal } from "react-icons/tb"; // Flip
import { Cropper } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";

const Photo = () => {
  const [preview, setPreview] = useState(localStorage.getItem("doctorImage") || null);
  const [fileName, setFileName] = useState(localStorage.getItem("doctorFileName") || "No file chosen");
  const [rotate, setRotate] = useState(parseInt(localStorage.getItem("doctorRotate")) || 0);
  const [flip, setFlip] = useState(localStorage.getItem("doctorFlip") === "true" || false);
  const cropperRef = useRef(null);

  useEffect(() => {
    if (preview) {
      localStorage.setItem("doctorImage", preview);
      localStorage.setItem("doctorFileName", fileName);
      localStorage.setItem("doctorRotate", rotate);
      localStorage.setItem("doctorFlip", flip);
    }
  }, [preview, fileName, rotate, flip]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setPreview(base64);
        setFileName(file.name);
        setRotate(0);
        setFlip(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRotate = () => setRotate((prev) => prev + 90);
  const handleFlip = () => setFlip((prev) => !prev);

  return (
    <div className="mx-auto p-10 bg-gray-50 rounded-2xl shadow-lg w-full md:w-[1400px]">
      <div className="text-3xl font-medium text-center text-black">
        Doctor Photograph
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
      </div>

      <div className="mt-5 flex flex-col items-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-800 transition"
        >
          Choose File
        </label>

        <span className="mt-2 text-gray-700">{fileName}</span>

        {preview && (
          <>
            <div
              className="mt-6 flex justify-center relative"
              style={{ width: "320px", height: "320px" }} // fixed container size
            >
              <Cropper
                src={preview}
                ref={cropperRef}
                stencilProps={{
                  aspectRatio: 1,    // square stencil
                  movable: false,    // stencil move disabled
                  resizable: false   // stencil size fixed
                }}
                zoomable={false}     // zoom disable
                style={{
                  width: "100%",
                  height: "100%",
                  transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`,
                  transition: "transform 0.3s ease",
                }}
              />

              {/* Inline CSS for stencil and handles */}
              <style>
                {`
                  /* Stencil handles chhote karna */
                  .advanced-cropper__stencil-handle {
                    width: 8px !important;
                    height: 8px !important;
                    background-color: #4f46e5;
                    border: 1px solid #fff;
                  }

                  /* Stencil border */
                  .advanced-cropper__stencil {
                    border-width: 1px !important;
                  }

                  /* Stencil background overlay halka karna */
                  .advanced-cropper__overlay {
                    background-color: rgba(0,0,0,0.1) !important;
                  }
                `}
              </style>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handleFlip}
                className="flex items-center gap-2 px-5 py-2 bg-blue-600 rounded-2xl text-white hover:bg-blue-800 hover:font-semibold"
              >
                <TbFlipHorizontal size={22} />
                Flip
              </button>

              <button
                onClick={handleRotate}
                className="flex items-center gap-2 px-5 py-2 bg-blue-600 rounded-2xl text-white hover:bg-blue-800 hover:font-semibold"
              >
                <FiRotateCw size={22} />
                Rotate
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex justify-between mt-5">
        <Link
          to="/doctor/1"
          className="px-4 py-2 font-sm bg-blue-600 rounded-2xl text-white ml-30 hover:bg-blue-800 hover:font-semibold"
        >
          Previous
        </Link>

        {preview && (
          <Link
            to="/new-poster"
            className="px-6 py-2 font-sm bg-blue-600 rounded-2xl text-white mr-30 hover:bg-blue-800 hover:font-semibold"
          >
            Next
          </Link>
        )}
      </div>
    </div>
  );
};

export default Photo;
