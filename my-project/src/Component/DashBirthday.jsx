import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Loader from './Loader';
import Swal from 'sweetalert2';
import Doctor from '../assets/img/doctor.png';

const DashBirthday = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [counter, setCounter] = useState(0);
  const [data, setDate] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 2;

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const filteredData = data.filter(item =>
    item.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
    item.meName?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / doctorsPerPage);
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = filteredData.slice(indexOfFirstDoctor, indexOfLastDoctor);

  const handleEdit = (doctor) => {
    navigate('/doctor', { state: { doctor } });
  };

  const handleDelete = (uin) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      timer: 2000,
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedData = data.filter(d => d.uin !== uin);
        setDate(updatedData);
        localStorage.setItem("dashboardData", JSON.stringify(updatedData));

        try {
          localStorage.removeItem(`doctorImage_${uin}`);
          localStorage.removeItem(`doctorFileName_${uin}`);
          localStorage.removeItem(`doctorRotate_${uin}`);
          localStorage.removeItem(`doctorFlip_${uin}`);

          const editing = JSON.parse(localStorage.getItem("editingDoctor"));
          if (editing && editing.uin === uin) localStorage.removeItem("editingDoctor");

          const latest = JSON.parse(localStorage.getItem("latestDoctor"));
          if (latest && latest.uin === uin) localStorage.removeItem("latestDoctor");
        } catch (err) {
          console.warn("Error cleaning localStorage for uin:", uin, err);
        }

        Swal.fire({
          title: "Deleted!",
          text: "Doctor has been deleted.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
          timerProgressBar: true
        });

        const newFiltered = updatedData.filter(item =>
          item.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
          item.meName?.toLowerCase().includes(search.toLowerCase())
        );
        const newTotalPages = Math.ceil(newFiltered.length / doctorsPerPage);
        if (currentPage > newTotalPages) {
          setCurrentPage(Math.max(newTotalPages, 1));
        }
      }
    });
  };

  useEffect(() => {
    if (!data || data.length === 0) {
      setCounter(0);
      return;
    }

    let start = 0;
    const end = data.length;
    const incrementTime = 500;

    const timer = setInterval(() => {
      start += 1;
      setCounter(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [data]);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("dashboardData")) || [];
    if (savedData.length > 0) setDate(savedData);
  }, []);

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
            to="/doctor"
            onClick={() => localStorage.removeItem("editingDoctor")}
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
                    <th className="py-3 px-4 text-center">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDoctors.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50 font-semibold">
                      <td className="py-2 px-4 text-center">{item.doctorName}</td>
                      <td className="py-2 px-4 text-center">{item.meName}</td>
                      <td className="py-2 px-4 text-center">
                        <button
                          className="bg-green-500 cursor-pointer text-white px-2 py-1 rounded hover:bg-green-600 transition duration-150"
                          onClick={() => handleEdit(item)}
                        >
                          <FaEdit size={20} />
                        </button>
                      </td>
                      <td className="py-2 px-4 text-center">
                        <button
                          className="bg-red-500 text-white cursor-pointer px-2 py-1 rounded hover:bg-red-600 transition duration-150"
                          onClick={() => handleDelete(item.uin)}
                        >
                          <FaTrash size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="flex justify-center mt-6 space-x-3">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-md bg-gray-300 hover:bg-blue-400 disabled:opacity-50"
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`px-3 py-1 rounded-full text-lg font-semibold h-10 w-10 flex items-center justify-center
                      transition-all duration-300 ease-in-out
                      ${currentPage === index + 1
                          ? "bg-blue-600 text-white shadow-lg ring-gray-700 scale-110"
                          : "bg-gray-300 text-black hover:bg-blue-400 hover:text-white hover:shadow-md"}`
                      }
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-md bg-gray-300 hover:bg-blue-400 disabled:opacity-50"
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
                        Object.keys(localStorage).forEach((key) => {
                          if (
                            key.startsWith("doctorImage_") ||
                            key.startsWith("doctorFileName_") ||
                            key.startsWith("doctorRotate_") ||
                            key.startsWith("doctorFlip_")
                          ) {
                            localStorage.removeItem(key);
                          }
                        });
                        localStorage.removeItem("dashboardData");
                        localStorage.removeItem("editingDoctor");
                        localStorage.removeItem("latestDoctor");
                        navigate("/home");
                      }
                    })
                  }}
                >
                  Clear All Data
                </button>
              ) : (
                <></>
              )}

            </>
          ) : search ? (
            <div className='text-xl text-gray-700 font-semibold text-center'>
              This Doctor doesn't Exist !
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <img
                src={Doctor}
                alt="No doctors available"
                className="w-75 h-50 mb-4 cursor-pointer"
              />
              <p className="text-gray-500 text-lg font-semibold">
                No Doctors available
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashBirthday;
