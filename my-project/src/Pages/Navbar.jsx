import React, { useState } from "react";
import { useNavigate, useLocation, replace } from "react-router-dom";
import { AiFillHome, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { MdDashboard } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import Swal from "sweetalert2";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { path: "home", label: "Home", icon: <AiFillHome size={20} /> },
    { path: "dashboard", label: "Dashboard", icon: <MdDashboard size={20} /> },
    { path: "doctor/:id", label: "Add Doctor", icon: <FaUserPlus size={20} /> },
    { path: "", label: "Log Out", icon: <FiLogOut size={20} /> },
  ];

  const handleButtonClick = (path) => {
    if (path === "") {
      Swal.fire({
        title: "Log Out!",
        text: "Are You Want to Log Out..?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes, Log Out!",
        cancelButtonText: "Cancel",
        cancelButtonColor: "#3085d6",
        timer: 2000,
        timerProgressBar: true
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.removeItem("Authentication");  
          navigate("/", {replace: "true"});
        }
      })
    }
    else {
      navigate(`/${path}`);
      setMenuOpen(false);
    }
  };

  return (
    <div className="max-w-[1400px] w-full bg-gray-100 shadow-md justify-center mx-auto rounded-2xl mt-3">
      <div className="flex justify-between items-center mx-auto p-4 sm:p-6">
        {/* <div className="max-w-[1400px] mx-auto flex justify-between items-center p-4 sm:p-6 rounded-2xl"> */}

        <div className="flex items-center">
          <img
            src="https://imagicahealth.live/mindvision/images/logo.png"
            alt="Logo"
            className="h-10 sm:h-12 w-auto"
          />
        </div>

        <div className="hidden sm:flex gap-3 items-center">
          {navItems.map((item, index) => {
            const isActive = location.pathname === `/${item.path}`;
            return (
              <button
                key={index}
                onClick={() => handleButtonClick(item.path) }
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${isActive
                  ? "bg-blue-500 text-white shadow"
                  : "bg-gray-300 text-black hover:bg-gray-400"
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="sm:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <AiOutlineClose size={28} /> : <AiOutlineMenu size={28} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden flex flex-col bg-gray-100 gap-2 p-4">
          {navItems.map((item, index) => {
            const isActive = location.pathname === `/${item.path}`;
            return (
              <button
                key={index}
                onClick={() => handleButtonClick(item.path)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-base transition-all duration-300 ${isActive
                  ? "bg-blue-500 text-white shadow"
                  : "bg-gray-300 text-black hover:bg-gray-400"
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Navbar;
