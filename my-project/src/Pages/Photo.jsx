import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cropper from "react-cropper";
import Loader from "../Component/Loader";
import { FaRedo, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { BsPhoneFlip } from "react-icons/bs";
import Swal from "sweetalert2";

const Photo = () => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("No File Chosen");
  const [rotate, setRotate] = useState(0);
  const [flip, setFlip] = useState(false);
  const [cameraFacing, setCameraFacing] = useState("");
  const [cameraUsed, setCameraUsed] = useState(false);
  const [fileUsed, setFileUsed] = useState(false);
  const [stream, setStream] = useState(null); 

  const canvasRef = useRef(null);
  const cropperRef = useRef(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const editingDoctor = JSON.parse(localStorage.getItem("editingDoctor"));
  const uin = editingDoctor?.uin || "new_doctor";

  useEffect(() => {
    const savedImage = localStorage.getItem(`doctorImage_${uin}`);
    const savedFileName = localStorage.getItem(`doctorFileName_${uin}`);
    const savedRotate = parseInt(localStorage.getItem(`doctorRotate_${uin}`)) || 0;
    const savedFlip = localStorage.getItem(`doctorFlip_${uin}`) === "true";
    if (savedImage) {
      setPreview(savedImage);
      setFileName(savedFileName);
      setRotate(savedRotate);
      setFlip(savedFlip);
      setFileUsed(true);
    }
  }, [uin]);

  useEffect(() => {
    if (preview) {
      localStorage.setItem(`doctorImage_${uin}`, preview);
      localStorage.setItem(`doctorFileName_${uin}`, fileName);
      localStorage.setItem(`doctorRotate_${uin}`, rotate);
      localStorage.setItem(`doctorFlip_${uin}`, flip);
    }
  }, [preview, fileName, rotate, flip, uin]);

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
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
        cancelButtonText: "Cancel",
      });

      if (choice.isDismissed){
        setCameraUsed(false)
        return;
      } 

      let facingMode = "environment";
      if (choice.isDenied) facingMode = "user";
      setCameraFacing(facingMode);

      const streamData = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
      });
      setStream(streamData);
      setCameraUsed(true);
      setFileUsed(false);
      setPreview(null);
      setFileName("Live Camera Stream");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Camera Access Denied",
        text: "Please allow camera access.",
      });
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
    if (!video) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL("image/png");
    setPreview(image);
    setFileName("captured_photo.png");

    stopStream();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        stopStream();
        setPreview(reader.result);
        setFileName(file.name);
        setRotate(0);
        setFlip(false);
        setFileUsed(true);
        setCameraUsed(false);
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

  const handleRotateRight = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const newRotate = (rotate + 90) % 360;
      cropper.rotate(90);
      setRotate(newRotate);
    }
  };

  const updateCroppedImage = () => {
    setLoading(true);
    setTimeout(() => {
      const cropper = cropperRef.current?.cropper;
      if (cropper) {
        const croppedData = cropper.getCroppedCanvas()?.toDataURL();
        if (croppedData) {
          setPreview(croppedData);
          localStorage.setItem(`doctorImage_${uin}`, croppedData);
        }
      }
      setLoading(false);
      navigate("/new-post");
    }, 800);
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
        <input
          type="file"
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-800 transition mt-2"
        >
          Choose File 📂
        </label>

        <button
          onClick={openCamera}
          className="cursor-pointer px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-800 transition mt-3"
        >
          Use Camera 📸
        </button>

        {cameraUsed && stream && (
          <div className="mt-4 flex flex-col items-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-[300px] h-[250px] bg-black rounded-xl"
            />
            <button
              onClick={captureFromStream}
              className="mt-3 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-800"
            >
              Capture
            </button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />

        <span className="mt-2 text-gray-700 text-sm md:text-base">
          {fileName}
        </span>

        {preview && (cameraUsed || fileUsed) && (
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
                zoomOnTouch={true}
                zoomOnWheel={true}
                guides={false}
                ref={cropperRef}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-center gap-5 mt-7 w-full">
              <button
                onClick={handleFlip}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition w-full sm:w-auto"
              >
                <BsPhoneFlip size={20} /> Flip
              </button>
              <button
                onClick={handleRotateRight}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition w-full sm:w-auto"
              >
                <FaRedo size={20} /> Rotate
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mt-5">
        <Link
          to="/doctor"
          className="flex items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800 transition"
        >
          <FaArrowLeft size={20} /> Previous
        </Link>

        {preview && (cameraUsed || fileUsed) && (
          <button
            onClick={updateCroppedImage}
            className="flex items-center justify-center px-6 py-2 gap-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800 transition"
          >
            Next <FaArrowRight size={20} className="mt-1" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Photo;
