// src/Pages/DashBirthday.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import Loader from "./Loader";
import Doctor from "../assets/img/doctor.png";
import Swal from "sweetalert2";
import { clearAllDoctors } from "./DoctorApi";

const DashBirthday = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [counter, setCounter] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 3;
  const navigate = useNavigate();

  useEffect(() => {
    const loadDashboard = () => {
      setLoading(true);
      try {
        const stored = JSON.parse(localStorage.getItem("dashboardData")) || [];
        const uniqueDoctors = Array.from(
          new Map(stored.map((doc) => [doc.uin?.trim().toLowerCase() || doc.id, doc])).values()
        );
        setData(uniqueDoctors);
      } catch (err) {
        console.error("Error reading dashboardData:", err);
        Swal.fire("Error", "Unable to read dashboard data.", "error");
        setData([]);
      } finally {
        setTimeout(() => setLoading(false), 500);
      }
    };

    loadDashboard();
    const onStorage = (e) => {
      if (e.key === "dashboardData") loadDashboard();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (data.length === 0) {
      setCounter(0);
      return;
    }
    let start = 0;
    const end = data.length;
    const timer = setInterval(() => {
      start++;
      setCounter(start);
      if (start >= end) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, [data]);

  const filteredData = data.filter((item) =>
    (item.doctorName || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / doctorsPerPage);
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = filteredData.slice(indexOfFirstDoctor, indexOfLastDoctor);

  const handleEdit = (doctor) => {
    // console.log(doctor);
    localStorage.setItem("editingDoctor", JSON.stringify(doctor));
    navigate(`/doctor/${doctor.id}`, { state: { doctor } });
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  // setTimeout(() => {
  //   setLoading(false)
  // }, 500);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 md:p-10 bg-gray-100 rounded-2xl shadow-lg">
        {loading && <Loader />}

        <div className="text-3xl font-semibold text-center text-gray-900 mb-4">
          Dashboard
          <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
          <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
        </div>
        <div className="flex justify-center flex-wrap gap-4 mb-6">
          <div className="py-3 px-6 bg-gray-50 border shadow rounded-2xl w-40 sm:w-48 md:w-52 text-center">
            <h1 className="text-2xl font-bold">{counter}</h1>
            <p className="text-sm font-semibold mt-1">Total Doctors</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name..."
            className="w-full sm:w-80 px-4 py-3 rounded-2xl shadow bg-gray-200 focus:ring-2 focus:ring-blue-200 focus:outline-none md:ml-20"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
          <Link
            to="/doctor/:id"
            state={{ newDoctor: true }}
            className="w-full sm:w-80 px-4 py-3 text-center bg-blue-600 text-white font-bold rounded-2xl shadow hover:bg-blue-700 transition md:mr-20"
          >
            + Add New Doctor
          </Link>
        </div>

        <div className="overflow-x-auto bg-gray-100 p-4 rounded-2xl shadow-md">
          {currentDoctors.length > 0 ? (
            <>
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-300 text-black">
                    <th className="py-3 px-4 text-center">Doctor Name</th>
                    <th className="py-3 px-4 text-center">ME Name</th>
                    <th className="py-3 px-4 text-center">Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDoctors.map((item, idx) => (
                    <tr
                      key={`${item.uin || item.id}-${indexOfFirstDoctor + idx}`}
                      className="border-b hover:bg-gray-50 font-semibold"
                    >
                      <td className="py-2 px-4 text-center">{item.doctorName}</td>
                      <td className="py-2 px-4 text-center">Test</td>
                      <td className="py-2 px-4 text-center">
                        <button
                          className="bg-green-500 cursor-pointer text-white px-2 py-1 rounded hover:bg-green-600 transition duration-150"
                          onClick={() => handleEdit(item)}
                        >
                          <FaEdit size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-6 gap-4">
                  <button
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg font-semibold ${currentPage === 1
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                      }`}
                  >
                    Previous
                  </button>

                  <span className="text-gray-700 font-semibold">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-lg font-semibold ${currentPage === totalPages
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                      }`}
                  >
                    Next
                  </button>
                </div>
              )}

              {totalPages > 1 ? (
                <button
                  className="bg-red-600 mt-5 font-bold text-gray-100 px-3 py-2 rounded-xl hover:bg-red-800 transition md:w-auto flex mx-auto items-center justify-center gap-2"
                  onClick={() => {
                    Swal.fire({
                      title: "Clear Storage !",
                      text: "Are You Want to Clear All Storage..?",
                      icon: "question",
                      showCancelButton: true,
                      confirmButtonText: "Yes",
                      cancelButtonText: "Cancel",
                      cancelButtonColor: "#3085d6",
                      timer: 2000,
                      timerProgressBar: true
                    }).then((result) => {
                      if (result.isConfirmed) {
                        try {
                          clearAllDoctors();
                          Swal.fire("Deleted!", "All doctor data removed successfully!", "success");
                          navigate("/home");  
                        } catch (error) {
                          console.error(error);
                          Swal.fire("Error!", "Failed to clear doctor data from server.", "error");
                        }
                      }
                    })
                  }}
                >
                  Clear All Doctors
                </button>
              ) : (
                <></>
              )}

            </>
          ) : search.trim() ? (
            <div className="flex flex-col items-center justify-center py-8">
              <p className="text-gray-500 text-lg font-semibold">
                This Doctor does not exist!
              </p>
            </div>
          ) : counter === 0 ? (
            <div className="flex flex-col items-center justify-center py-8">
              <img
                src={Doctor}
                alt="No doctors available"
                className="w-75 h-50 mb-4 cursor-pointer"
              />
              <p className="text-gray-500 text-lg font-semibold">
                Doctor is not available!
              </p>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashBirthday;