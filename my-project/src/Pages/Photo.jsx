// src/Pages/Photo.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cropper from "react-cropper";
import Loader from "../Component/Loader";
import { FaRedo, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { BsPhoneFlip } from "react-icons/bs";
import Swal from "sweetalert2";
import { getAllDoctors, updateDoctor } from "../Component/DoctorApi";

const Photo = () => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("No File Chosen");
  const [rotate, setRotate] = useState(0);
  const [flip, setFlip] = useState(false);
  const [cameraUsed, setCameraUsed] = useState(false);
  const [fileUsed, setFileUsed] = useState(false);
  const [stream, setStream] = useState(null);

  const cropperRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const editingDoctor = JSON.parse(localStorage.getItem("editingDoctor"));
  const uin = editingDoctor?.uin;

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!uin) return;
        const res = await getAllDoctors();
        const doctor = res?.data?.find((d) => d.uin?.trim().toLowerCase() === uin.trim().toLowerCase());
        if (doctor) {
          setPreview(doctor.doctorImage || null);
          setRotate(doctor.doctorRotate || 0);
          setFlip(doctor.doctorFlip || false);
          if (doctor.doctorImage) setFileUsed(true);
        } else {
          setPreview(editingDoctor?.doctorImage || null);
          setRotate(editingDoctor?.doctorRotate || 0);
          setFlip(editingDoctor?.doctorFlip || false);
          if (editingDoctor?.doctorImage) setFileUsed(true);
        }
      } catch (error) {
        console.error("Error fetching doctor:", error);
        setPreview(editingDoctor?.doctorImage || null);
        setRotate(editingDoctor?.doctorRotate || 0);
        setFlip(editingDoctor?.doctorFlip || false);
        if (editingDoctor?.doctorImage) setFileUsed(true);
      }
    };
    fetchDoctor();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uin]);

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  const openCamera = async () => {
    try {
      const choice = await Swal.fire({
        title: "Choose Camera",
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonText: "Back Camera",
        denyButtonText: "Front Camera",
      });
      if (choice.isDismissed) return;

      const facingMode = choice.isDenied ? "user" : "environment";
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode } });
      setStream(mediaStream);
      setCameraUsed(true);
      setFileUsed(false);
      setPreview(null);
    } catch (err) {
      Swal.fire("Error", "Please allow camera access!", "error");
    }
  };

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    }
  }, [stream]);

  const captureFromStream = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const image = canvas.toDataURL("image/png");
    setPreview(image);
    setFileUsed(true);
    setFileName("Captured Photo");
    stopStream();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
        setFileName(file.name);
        setRotate(0);
        setFlip(false);
        setFileUsed(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFlip = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const newFlip = !flip;
      setFlip(newFlip);
      cropper.scaleX(newFlip ? -1 : 1);
    }
  };

  const handleRotate = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      cropper.rotate(90);
      setRotate((prev) => (prev + 90) % 360);
      console.log(rotate)
    }
  };

  const updateCroppedImage = async () => {
    // setLoading(true);

    try {
      const cropper = cropperRef.current?.cropper;
      const croppedData = cropper?.getCroppedCanvas()?.toDataURL();

      if (!croppedData || !uin) {
        Swal.fire("Error", "Missing doctor data or image!", "error");
        setLoading(false);
        return;
      }

      const existingEditing = JSON.parse(localStorage.getItem("editingDoctor")) || {};
      const updatedLocal = {
        ...existingEditing,
        doctorImage: croppedData,
        doctorRotate: rotate,
        doctorFlip: flip,
        // gender: existingEditing.gender,
        // date: existingEditing.date,
        // anniversaryDate: existingEditing.anniversaryDate,
      };
      console.log(updatedLocal)
      localStorage.setItem("editingDoctor", JSON.stringify(updatedLocal));

      try {
        const res = await getAllDoctors();
        const doctorOnServer = res?.data?.find((d) => d.uin?.trim().toLowerCase() === uin.trim().toLowerCase());
        if (doctorOnServer && doctorOnServer.id) {
          await updateDoctor(doctorOnServer.id, {
            ...doctorOnServer,
            doctorImage: croppedData,
            doctorRotate: rotate,
            doctorFlip: flip,
          });
        }
      } catch (e) {
        console.warn("Could not update server (ok to ignore if offline):", e);
      }

      navigate("/new-post");
    } catch (error) {
      console.error("Error updating doctor photo:", error);
      Swal.fire("Error", "Failed to update doctor image!", "error");
    } finally {
      // setLoading(false);
    }
  };

  return (
    <div className="mx-auto p-10 bg-gray-100 rounded-2xl shadow-lg relative">
      {loading && <Loader />}
      <div className="text-3xl font-medium text-center text-black">
        Doctor Photograph
        <h1 className="w-[25%] h-0.5 bg-gray-500 mx-auto mt-1"></h1>
        <h1 className="w-[25%] h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
      </div>

      <div className="mt-5 flex flex-col items-center">
        <input type="file" id="fileInput" onChange={handleFileChange} accept="image/*" className="hidden" />
        <label
          htmlFor="fileInput"
          className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-800 mt-2"
        >
          Choose File 📂
        </label>

        <button
          onClick={openCamera}
          className="cursor-pointer px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-800 mt-3"
        >
          Use Camera 📸
        </button>

        {cameraUsed && stream && (
          <div className="mt-4 flex flex-col items-center">
            <video ref={videoRef} autoPlay playsInline className="w-[300px] h-[250px] bg-black rounded-xl" />
            <button
              onClick={captureFromStream}
              className="mt-3 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-800"
            >
              Capture
            </button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />

        <span className="mt-2 text-gray-700 text-sm md:text-base">{fileName}</span>

        {preview && fileUsed && (
          <>
            <div className="w-full md:w-[500px] mt-4">
              <Cropper
                src={preview}
                style={{ height: 250 }}
                aspectRatio={1}
                viewMode={1}
                dragMode="move"
                cropBoxMovable={false}
                cropBoxResizable={false}
                zoomOnWheel={true}
                guides={false}
                ref={cropperRef}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-center gap-5 mt-7 w-full">
              <button
                onClick={handleFlip}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 w-full sm:w-auto"
              >
                <BsPhoneFlip size={20} /> Flip
              </button>
              <button
                onClick={handleRotate}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 w-full sm:w-auto"
              >
                <FaRedo size={20} /> Rotate
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mt-5">
        <Link
          to="/doctor/:id"
          className="flex items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800 transition"
        >
          <FaArrowLeft size={20} /> Previous
        </Link>

        {preview && fileUsed && (
          <button
            onClick={updateCroppedImage}
            className="flex items-center justify-center px-6 py-2 gap-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800 transition"
          >
            Next <FaArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Photo;
