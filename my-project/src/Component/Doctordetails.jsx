import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from 'sweetalert2';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Loader from './Loader';
import { queryDoctorByUin } from "../Component/DoctorApi";

const CustomDatePicker = ({ label, value, onChange }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const today = new Date();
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
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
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
      .then(data => setDoctors(data.doctors || []))
      .catch(err => {
        console.error("Error loading doctors from db.json:", err);
        setDoctors([]);
      });
  }, []);

  useEffect(() => {
    const loadInitial = async () => {
      if (location.state?.newDoctor) {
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
        return;
      }

      if (location.state?.doctor) {
        const passed = location.state.doctor;
        try {
          if (passed.uin) {
            const res = await queryDoctorByUin(passed.uin);
            if (res?.data && res.data.length > 0) {
              const serverDoc = res.data[0];
              const doc = {
                ...passed,
                ...serverDoc,
                doctorRotate: serverDoc.doctorRotate ?? passed.doctorRotate ?? 0,
                doctorFlip: serverDoc.doctorFlip ?? passed.doctorFlip ?? false,
                date: serverDoc.date ?? passed.date ?? "",
                anniversaryDate: serverDoc.anniversaryDate ?? passed.anniversaryDate ?? "",
                gender: serverDoc.gender ?? passed.gender ?? "",
              };
              setIsEditMode(true);
              setDoctorDetails({
                doctorName: doc.doctorName || "",
                uin: doc.uin || "",
                city: doc.city || "",
                qualification: doc.qualification || "",
                speciality: doc.speciality || "",
                mobile: doc.mobile || "",
                gender: doc.gender || "",
              });
              setDate(doc.date || "");
              setAnniversaryDate(doc.anniversaryDate || "");
              localStorage.setItem("editingDoctor", JSON.stringify(doc));
              return;
            }
          }
        } catch (err) {
          console.warn("Server fetch failed in DoctorDetails; using passed doctor", err);
        }

        const docFallback = {
          ...passed,
          doctorRotate: passed.doctorRotate ?? 0,
          doctorFlip: passed.doctorFlip ?? false,
          date: passed.date ?? "",
          anniversaryDate: passed.anniversaryDate ?? "",
          gender: passed.gender ?? "",
        };
        setIsEditMode(true);
        setDoctorDetails({
          doctorName: docFallback.doctorName || "",
          uin: docFallback.uin || "",
          city: docFallback.city || "",
          qualification: docFallback.qualification || "",
          speciality: docFallback.speciality || "",
          mobile: docFallback.mobile || "",
          gender: docFallback.gender || "",
        });
        setDate(docFallback.date || "");
        setAnniversaryDate(docFallback.anniversaryDate || "");
        localStorage.setItem("editingDoctor", JSON.stringify(docFallback));
        return;
      }

      const doctor = JSON.parse(localStorage.getItem("editingDoctor"));
      if (doctor) {
        setIsEditMode(true);
        setDoctorDetails({
          doctorName: doctor.doctorName || "",
          uin: doctor.uin || "",
          city: doctor.city || "",
          qualification: doctor.qualification || "",
          speciality: doctor.speciality || "",
          mobile: doctor.mobile || "",
          gender: doctor.gender || "",
        });
        setDate(doctor.date || "");
        setAnniversaryDate(doctor.anniversaryDate || "");
      }
    };

    loadInitial();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const Valid = async () => {
    const { doctorName, uin, city, qualification, speciality, mobile, gender } = doctorDetails;

    const fields = [
      { key: "doctorName", label: "Doctor Name !", value: doctorName },
      { key: "uin", label: "UIN !", value: uin },
      { key: "city", label: "City !", value: city },
      { key: "qualification", label: "Qualification !", value: qualification },
      { key: "speciality", label: "Speciality !", value: speciality },
      { key: "mobile", label: "Mobile !", value: mobile },
      { key: "gender", label: "Gender !", value: gender },
      { key: "date", label: "Date !", value: date },
      { key: "anniversaryDate", label: "Anniversary Date !", value: anniversaryDate }
    ];

    for (let field of fields) {
      if (!field.value) {
        Swal.fire({
          icon: "error",
          title: "Oops..",
          text: `Please Enter The ${field.label}`,
          timer: 2000,
          timerProgressBar: true,
        });
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      const toStore = {
        ...doctorDetails,
        date: date,
        anniversaryDate: anniversaryDate,
        gender: doctorDetails.gender,
        doctorRotate: JSON.parse(localStorage.getItem("editingDoctor"))?.doctorRotate ?? 0,
        doctorFlip: JSON.parse(localStorage.getItem("editingDoctor"))?.doctorFlip ?? false,
      };

      console.log(" Final data before saving:", {
        gender: toStore.gender,
        date: toStore.date,
        anniversaryDate: toStore.anniversaryDate,
      });

      localStorage.setItem("editingDoctor", JSON.stringify(toStore));

      setLoading(false);
      navigate('/photo');
    }, 500);
  };

  const handleSelectChange = (e) => {
    const name = e.target.value;
    setSelectedDoctor(name);

    const doctor = doctors.find(d => d.doctorName === name);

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
      gender: doctor.gender ?? ""
    });

    setDate("");
    setAnniversaryDate("");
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
          to="/doctor/:id"
          state={{ newDoctor: true }}
          className="w-full md:w-auto px-4 py-3 text-center bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-2xl shadow md:mr-20"
          onClick={() => {
            setIsEditMode(false);
            setDoctorDetails({
              doctorName: "",
              uin: "",
              city: "",
              qualification: "",
              speciality: "",
              mobile: "",
              gender: "",
            });
            setDate("");
            setAnniversaryDate("");
            setSelectedDoctor("");
          }}
        >
          + Add New Doctor
        </Link>
      </div>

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
                className={`h-5 w-5 transform transition-transform duration-200 ${showDropdown ? "rotate-180" : "rotate-0"}`}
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
                      key={d.uin || d.id}
                      onClick={() => {
                        handleSelectChange({ target: { value: d.doctorName } });
                        setShowDropdown(false);
                      }}
                      className={`py-2 px-4 cursor-pointer hover:bg-blue-500 hover:text-white ${selectedDoctor === d.doctorName ? "bg-blue-100" : ""}`}
                    >
                      {d.doctorName}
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
        {[
          { label: "Doctor Name", name: "doctorName", type: "text", placeholder: "Enter Doctor Name without Dr.Prefix" },
          { label: "UIN No", name: "uin", type: "text", placeholder: "Enter Doctor UIN No" },
          { label: "City", name: "city", type: "text", placeholder: "Enter City" },
          { label: "Qualification", name: "qualification", type: "text", placeholder: "Enter Qualification" },
          { label: "Speciality", name: "speciality", type: "text", placeholder: "Enter Speciality" },
          { label: "Mobile Number", name: "mobile", type: "number", placeholder: "Enter Mobile Number" },
        ].map(({ label, name, type, placeholder }) => (
          <div key={name} className="mt-6">
            <span className="text-lg text-blue-950 font-bold">{label}</span>
            <input
              type={type}
              value={doctorDetails[name]}
              onChange={(e) => setDoctorDetails({ ...doctorDetails, [name]: e.target.value })}
              placeholder={placeholder}
              className="w-full py-2.5 px-4 bg-gray-200 rounded-xl mt-2"
            />
          </div>
        ))}

        <div className="mt-6">
          <span className="text-lg text-blue-950 font-bold">Gender</span>
          <div className="flex gap-10 mt-2 flex-wrap">
            {["Male", "Female"].map((g) => (
              <label key={g} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={doctorDetails.gender === g}
                  onChange={(e) => setDoctorDetails({ ...doctorDetails, gender: e.target.value })}
                  className={`form-radio h-5 w-5 ${g === "Male" ? "text-blue-600" : "text-pink-600"}`}
                />
                <span className="text-black font-semibold">{g}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <CustomDatePicker label="Date" value={date} onChange={setDate} />
      <CustomDatePicker label="Anniversary Date" value={anniversaryDate} onChange={setAnniversaryDate} />

      <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-8 gap-4 px-4">
        <Link
          to="/dashboard"
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded-2xl md:ml-30 text-white text-sm hover:bg-blue-800 hover:font-semibold w-full sm:w-auto transition duration-100 "
        >
          <FaArrowLeft size={20} className="" /> Previous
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
