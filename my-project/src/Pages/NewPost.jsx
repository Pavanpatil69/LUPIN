// src/Pages/NewPost.jsx
import React, { useState, useEffect } from "react";
import happy from "../assets/img/birthday-greeting.png";
import { useNavigate } from "react-router-dom";
import { FaCheck, FaArrowLeft } from "react-icons/fa";
import Swal from "sweetalert2";
import Loader from "../Component/Loader";
import {
  queryDoctorByUin,
  updateDoctor,
  addDoctor,
  getAllDoctors,
} from "../Component/DoctorApi";

const NewPost = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [image, setImage] = useState(null);
  const [rotate, setRotate] = useState(0);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const stored = JSON.parse(localStorage.getItem("editingDoctor"));
        if (!stored?.uin) {
          Swal.fire({
            icon: "error",
            title: "No doctor found",
            text: "Please fill doctor details first.",
          });
          navigate("/doctor");
          return;
        }

        let mergedDoc = { ...stored };

        try {
          const res = await queryDoctorByUin(stored.uin);
          if (res.data.length > 0) {
            const docFromServer = res.data[0];
            mergedDoc = {
              ...docFromServer,
              ...stored,
              gender: stored.gender || "",
              date: stored.date || "",
              anniversaryDate: stored.anniversaryDate || "",
              doctorImage: stored.doctorImage || docFromServer.doctorImage || null,
              doctorRotate: stored.doctorRotate || docFromServer.doctorRotate || 0,
              doctorFlip: stored.doctorFlip || docFromServer.doctorFlip || false,
            };
          }
        } catch (err) {
          console.warn("Server query failed, using only local editingDoctor", err);
        }

        console.log(" mergedDoc before setting:", mergedDoc);

        setEditingDoctor(mergedDoc);
        setImage(mergedDoc.doctorImage || null);
        setRotate(mergedDoc.doctorRotate || 0);
        setFlip(mergedDoc.doctorFlip || false);
      } catch (error) {
        console.error("Error fetching doctor:", error);
      }
    };

    fetchDoctor();
  }, [navigate]);

  const isDuplicateInArray = (arr, doc) => {
    if (!doc) return false;
    const uin = (doc.uin || "").trim().toLowerCase();
    const name = (doc.doctorName || "").trim().toLowerCase();
    return arr.some(
      (d) =>
        (d.uin || "").trim().toLowerCase() === uin ||
        (d.doctorName || "").trim().toLowerCase() === name
    );
  };

  const handleSubmit = async () => {
    // setLoading(true);
    try {
      if (!editingDoctor || !editingDoctor.uin) {
        Swal.fire({
          icon: "error",
          title: "No doctor selected",
          text: "Please fill doctor details before submitting.",
        });
        // setLoading(false);
        return;
      }

      const doctorNameSafe =
        editingDoctor?.doctorName && editingDoctor.doctorName.trim() !== ""
          ? editingDoctor.doctorName.startsWith("Dr.")
            ? editingDoctor.doctorName
            : `Dr. ${editingDoctor.doctorName}`
          : "Dr. Unknown";

      const doctorWithImage = {
        ...editingDoctor,
        doctorName: doctorNameSafe,
        doctorImage: image || editingDoctor.doctorImage || null,
        doctorRotate: rotate,
        doctorFlip: flip,
        // gender/date/anniversaryDoctorDetails
        date: editingDoctor.date || "",
        anniversaryDate: editingDoctor.anniversaryDate || "",
        gender: editingDoctor.gender || "",
      };

      console.log(" doctorWithImage before saving:", doctorWithImage);

      try {
        const resAll = await getAllDoctors();
        const existingOnServer = resAll.data.find(
          (doc) =>
            doc.uin?.trim().toLowerCase() ===
            doctorWithImage.uin?.trim().toLowerCase()
        );

        if (existingOnServer) {
          await updateDoctor(existingOnServer.id, {
            ...existingOnServer,
            ...doctorWithImage,
          });
        } else {
          await addDoctor(doctorWithImage);
        }
      } catch (err) {
        console.warn(
          "Server add/update failed (ok if offline or mock server):",
          err
        );
      }

      const dashboardDoctors =
        JSON.parse(localStorage.getItem("dashboardData")) || [];

      if (!isDuplicateInArray(dashboardDoctors, doctorWithImage)) {
        const newArray = [...dashboardDoctors, doctorWithImage];
        localStorage.setItem("dashboardData", JSON.stringify(newArray));
      } else {
        const updated = dashboardDoctors.map((d) =>
          (d.uin || "").trim().toLowerCase() ===
            (doctorWithImage.uin || "").trim().toLowerCase()
            ? { ...d, ...doctorWithImage }
            : d
        );
        localStorage.setItem("dashboardData", JSON.stringify(updated));
      }

      localStorage.setItem("doctorSubmitted", "true");
      localStorage.setItem("editingDoctor", JSON.stringify(doctorWithImage));

      Swal.fire({
        icon: "success",
        title: "Doctor Details Submitted",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/final");
    } catch (error) {
      console.error("Error while submitting doctor:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong while submitting doctor details.",
      });
    } finally {
      // setLoading(false);
    }
  };

  setTimeout(() => {
    setLoading(false)
  }, 500);

  return (
    <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 md:p-10 bg-gray-100 rounded-2xl shadow-lg">
      {loading && <Loader />}

      <div className="text-3xl font-medium text-center text-black">
        Poster Preview
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
      </div>

      <div className="relative flex justify-center mt-10">
        <img
          src={happy}
          alt="Poster"
          className="w-[100%] h-auto rounded-4xl shadow"
        />

        {image && (
          <img
            src={image}
            alt="Doctor"
            className="absolute object-cover rounded-full shadow-lg"
            style={{
              top: "24.6%",
              left: "49.4%",
              transform: `translateX(-50%)`,
              width: "65%",
              height: "auto",
              aspectRatio: "1 / 1",
            }}
          />
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
        <button
          className="flex items-center justify-center px-4 py-2 gap-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800"
          onClick={() => navigate("/photo")}
        >
          <FaArrowLeft size={20} /> Previous
        </button>

        <button
          className="flex items-center justify-center px-6 py-2 gap-2 w-full sm:w-auto bg-blue-600 rounded-2xl text-white hover:bg-blue-800"
          onClick={handleSubmit}
        >
          Submit <FaCheck size={20} />
        </button>
      </div>
    </div>
  );
};

export default NewPost;
