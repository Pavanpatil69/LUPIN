import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Icons, toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Loader from './Loader';
const CustomDatePicker = ({ label, value, onChange }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const today = new Date();

  // State for selected month/year
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handleDateClick = (day) => {
    const formatted = `${currentYear}-${(currentMonth + 1).toString().padStart(2, "0")}-${day
      .toString()
      .padStart(2, "0")}`;
    onChange(formatted);
    setShowCalendar(false);
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  return (
    <div className="mt-6 relative">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg text-blue-950 font-bold">{label}</span>
      </div>

      <div
        onClick={() => setShowCalendar(true)}
        className="w-full py-2.5 px-4 bg-gray-200 rounded-xl cursor-pointer"
      >
        {value || `Enter ${label}`}
      </div>

      {showCalendar && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-lg w-[350px]">
            {/* Header with month/year navigation */}
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={handlePrevMonth}
                className="text-blue-600 hover:text-blue-800 font-bold"
              >
                ◀
              </button>
              <span className="font-bold text-lg">
                {new Date(currentYear, currentMonth).toLocaleString("default", { month: "long" })} {currentYear}
              </span>
              <button
                onClick={handleNextMonth}
                className="text-blue-600 hover:text-blue-800 font-bold"
              >
                ▶
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-semibold">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 mt-2 text-center">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`}></div>
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className="p-2 rounded hover:bg-blue-500 hover:text-white cursor-pointer"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="mt-4 text-right">
              <button
                onClick={() => setShowCalendar(false)}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


const DoctorDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);


  const [doctorDetails, setDoctorDetails] = useState({
    doctorName: "",
    uin: "",
    city: "",
    qualification: "",
    speciality: "",
    mobile: "",
    gender: ""
  });

  const [date, setDate] = useState("");
  const [anniversaryDate, setAnniversaryDate] = useState("");

  useEffect(() => {
    fetch("/db.json")
      .then(res => res.json())
      .then(data => setDoctors(data.doctors));
  }, []);

  // Load doctor details
  useEffect(() => {
    if (location.state?.doctor) {
      // Edit mode
      const doctor = location.state.doctor;
      setIsEditMode(true);
      setDoctorDetails({ ...doctor });
      setDate(doctor.date || "");
      setAnniversaryDate(doctor.anniversaryDate || "");
      localStorage.setItem("editingDoctor", JSON.stringify(doctor));
    } else {
      // Location.state empty → pichla doctor dekhna ho
      const doctor = JSON.parse(localStorage.getItem("editingDoctor"));
      if (doctor) {
        setIsEditMode(true);
        setDoctorDetails({ ...doctor });
        setDate(doctor.date || "");
        setAnniversaryDate(doctor.anniversaryDate || "");
      } else {
        // Add new mode
        setIsEditMode(false);
        setDoctorDetails({
          doctorName: "",
          uin: "",
          city: "",
          qualification: "",
          speciality: "",
          mobile: "",
          gender: ""
        });
        setDate("");
        setAnniversaryDate("");
      }
    }
  }, [location.state]);

  // const Valid = () => {
  //   const { doctorName, uin, city, qualification, speciality, mobile, gender } = doctorDetails;
  //   const existingDoctors = JSON.parse(localStorage.getItem("dashboardData")) || [];

  //   // Ye check karega ki doctor edit mode me hai ya add mode me
  //   const editingDoctor = JSON.parse(localStorage.getItem("editingDoctor"));
  //   const isEditingSame = editingDoctor && editingDoctor.uin === doctorDetails.uin;

  //   //  Duplicate Validation check karega
  //   if (!isEditMode) {
  //     // Add Mode me check validatiopn
  //     const duplicate = existingDoctors.find(
  //       d => d.uin === uin || d.doctorName.toLowerCase() === doctorName.toLowerCase()
  //     );
  //     if (duplicate) {
  //       toast.error("This doctor already exists!");
  //       return;
  //     }
  //   } else if (isEditMode && !isEditingSame) {
  //     // Edit Mode me agar UIN change karke kisi aur doctor ka ho gaya to error aayeqa
  //     const duplicate = existingDoctors.find(
  //       d => d.uin === uin && d.uin !== editingDoctor.uin
  //     );
  //     if (duplicate) {
  //       toast.error("This doctor already exists!");
  //       return;
  //     }
  //   }

  //   if (doctorName && uin && city && qualification && speciality && mobile && gender && date && anniversaryDate) {
  //     if (isEditMode) {
  //       const updatedDoctors = existingDoctors.map(d =>
  //         d.uin === editingDoctor.uin
  //           ? { ...doctorDetails, date, anniversaryDate, meName: d.meName }
  //           : d
  //       );
  //       localStorage.setItem("dashboardData", JSON.stringify(updatedDoctors));
  //     } else {
  //       const newDoctor = {
  //         doctorName: `Dr. ${doctorName}`,
  //         uin,
  //         city,
  //         qualification,
  //         speciality,
  //         mobile,
  //         gender,
  //         date,
  //         anniversaryDate,
  //         meName: "Test"
  //       };
  //       localStorage.setItem("dashboardData", JSON.stringify([...existingDoctors, newDoctor]));
  //     }
  //     localStorage.setItem("editingDoctor", JSON.stringify({
  //       ...doctorDetails,
  //       date,
  //       anniversaryDate
  //     }));

  //     navigate('/photo');
  //   } else {
  //     toast.error("Please fill all fields");
  //   }
  // };

  const Valid = () => {
    const { doctorName, uin, city, qualification, speciality, mobile, gender } = doctorDetails;
    // console.log(gender)

    if (!doctorName) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Doctor Name!",
        timer: 2000,
        // showConfirmButton: false, 
        timerProgressBar: true
        // footer: '<a href="#">Why do I have this issue?</a>'
      })
      return
    }

    if (!uin) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the UIN!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!city) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the City!", timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!qualification) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Qualification!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!speciality) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Speciality!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!mobile) {
      Swal.fire({
        icon: "error",
        title: "Oops....",
        text: "Please Enter the Mobile!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!gender) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Gender!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!date) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Date!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }

    if (!anniversaryDate) {
      Swal.fire({
        icon: "error",
        title: "Oops..",
        text: "Please Enter the Anniversary Date!",
        timer: 2000,
        timerProgressBar: true
      })
      return;
    }
    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("editingDoctor", JSON.stringify({
        ...doctorDetails,
        date,
        anniversaryDate
      }));
      setLoading(false)
      navigate('/photo');
    }, 500);
  };

  setTimeout(() => {
    setLoading(false)
  }, 500);

  const handleSelectChange = (e) => {
    const name = e.target.value;
    setSelectedDoctor(name);

    const doctor = doctors.find(d => d.selectName === name);

    const existingDoctors = JSON.parse(localStorage.getItem("dashboardData")) || [];

    if (!doctor) {
      setDoctorDetails({
        doctorName: "",
        uin: "",
        city: "",
        qualification: "",
        speciality: "",
        mobile: "",
        gender: ""
      });
      setDate("");
      setAnniversaryDate("");
      return;
    }

    const isDuplicate = existingDoctors.some(d => d.uin === doctor.uin);

    if (isDuplicate) {
      Swal.fire({
        icon: "warning",
        title: "Oops..",
        text: `${name} Is Already Exist!`,
        timer: 2000,
        timerProgressBar: true
      });
      setSelectedDoctor("");
      return;
    }

    setDoctorDetails({
      doctorName: doctor.doctorName,
      uin: doctor.uin,
      city: doctor.city,
      qualification: doctor.qualification,
      speciality: doctor.speciality,
      mobile: doctor.mobile,
      gender: doctor.gender || ""
    });

    setDate(doctor.date || "");
    setAnniversaryDate(doctor.anniversaryDate || "");
    setIsEditMode(true);
  };


  return (
    <div className="mx-auto p-10 bg-gray-100 rounded-2xl shadow-lg">
      {loading && <Loader />}

      <div className="text-2xl md:text-3xl font-semibold text-center text-black">
        Doctor Details
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-1"></h1>
        <h1 className="w-75 h-0.5 bg-gray-500 mx-auto mt-0.5"></h1>
      </div>
      <div className="flex justify-center md:justify-end md:mt-6 mt-10">
        <Link
          to='/doctor'
          className='w-full md:w-auto px-4 py-3 text-center bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-2xl shadow md:mr-20'
          onClick={() => {
            localStorage.removeItem("editingDoctor");
            setIsEditMode(false);
            setDoctorDetails({
              doctorName: "",
              uin: "",
              city: "",
              qualification: "",
              speciality: "",
              mobile: "",
              gender: ""
            });
            setDate("");
            setAnniversaryDate("");
            setSelectedDoctor("");
          }}
        >
          +Add New Doctor
        </Link>

      </div>


      {/* <div className="mt-7">
        <span className="text-lg text-blue-950 font-bold">Select Name</span>
        <select
          value={selectedDoctor}
          onChange={handleSelectChange}
          className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
        >
          <option value="">Select Name</option>
          {doctors.map(d => ( 
            <option key={d.uin} value={d.selectName}>{d.selectName}</option>
          ))}
        </select>
      </div> */}

      {!isEditMode && (
        <div className="mt-4 relative">
          <span className="text-lg text-blue-950 font-bold">Select Name</span>

          <div className="relative mt-2">
            <div
              className="w-full py-2.5 px-4 bg-gray-200 rounded-xl cursor-pointer flex justify-between items-center"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <span>{selectedDoctor || "Select Name"}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 transform transition-transform duration-200 ${showDropdown ? "rotate-180" : "rotate-0"
                  }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {showDropdown && (
              <ul className="absolute z-10 mt-1 w-full bg-white rounded-xl shadow-lg max-h-60 overflow-auto">
                {doctors.length > 0 ? (
                  doctors.map((d) => (
                    <li
                      key={d.uin}
                      onClick={() => {
                        handleSelectChange({ target: { value: d.selectName } });
                        setShowDropdown(false);
                      }}
                      className={`py-2 px-4 cursor-pointer hover:bg-blue-500 hover:text-white ${selectedDoctor === d.selectName ? "bg-blue-100" : ""
                        }`}
                    >
                      {d.selectName}
                    </li>
                  ))
                ) : (
                  <li className="py-2 px-4 text-gray-500">No doctors available</li>
                )}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-1">
        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Doctor Name</span>
          <input
            type="text"
            value={doctorDetails.doctorName}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, doctorName: e.target.value })}
            placeholder="Enter Doctor Name without Dr.Prefix"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">UIN No</span>
          <input
            type="text"
            value={doctorDetails.uin}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, uin: e.target.value })}
            placeholder="Enter Doctor UIN No"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">City</span>
          <input
            type="text"
            value={doctorDetails.city}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, city: e.target.value })}
            placeholder="Enter City"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Qualification</span>
          <input
            type="text"
            value={doctorDetails.qualification}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, qualification: e.target.value })}
            placeholder="Enter Qualification"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Speciality</span>
          <input
            type="text"
            value={doctorDetails.speciality}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, speciality: e.target.value })}
            placeholder="Enter Speciality"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Mobile Number</span>
          <input
            type="number"
            value={doctorDetails.mobile}
            onChange={(e) => setDoctorDetails({ ...doctorDetails, mobile: e.target.value })}
            placeholder="Enter Mobile Number"
            className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
          />
        </div>

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Gender</span>
          <div className="flex gap-10 mt-2 flex-wrap">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={doctorDetails.gender === "Male"}
                onChange={(e) => setDoctorDetails({ ...doctorDetails, gender: e.target.value })}
                className="form-radio h-5 w-5 text-blue-600"
              />
              <span className="text-black font-semibold">Male</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={doctorDetails.gender === "Female"}
                onChange={(e) => setDoctorDetails({ ...doctorDetails, gender: e.target.value })}
                className="form-radio h-5 w-5 text-pink-600"
              />
              <span className="text-black font-semibold">Female</span>
            </label>
          </div>
        </div>
      </div>

      <CustomDatePicker label="Date" value={date} onChange={setDate} />
      <CustomDatePicker label="Anniversary Date" value={anniversaryDate} onChange={setAnniversaryDate} />

      {/* <div className="flex justify-between mt-8"> */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-8 gap-4 px-4">
        <Link
          to="/dashboard"
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded-2xl md:ml-30 text-white text-sm hover:bg-blue-800 hover:font-semibold w-full sm:w-auto transition duration-100 "
        >
          <FaArrowLeft size={20} className=""/> Previous
        </Link>

        <button
          onClick={Valid}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded-2xl md:mr-30 text-white text-sm hover:bg-blue-800 hover:font-semibold w-full sm:w-auto transition duration-100"
        >
          Next <FaArrowRight size={20} className="" />
        </button>
      </div>

    </div>
  );
};

export default DoctorDetails;
