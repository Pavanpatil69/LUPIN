import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut } from "react-icons/fi";
import Swal from 'sweetalert2';
import Loader from '../Component/Loader';

const Dashboard = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true);
  const Delete = () => {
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
        navigate("/", { replace: true })
      }
    })
  }
  setTimeout(() => {
    setLoading(false)
  }, 500);

  const image1 = "https://imagicahealth.live/mindvision/images/lupisert.png";
  const image2 = "https://imagicahealth.live/mindvision/assets/img/IndependenceDayBtn.png";
  const image3 = "https://imagicahealth.live/mindvision/assets/img/kyc_reminderBtn.png";
  const image4 = "https://imagicahealth.live/mindvision/assets/img/teamKYCBtn.png";
  const image5 = "https://imagicahealth.live/mindvision/images/cannepsy.png";
  const image6 = "https://imagicahealth.live/mindvision/assets/img/atp.png";
  const image7 = "https://imagicahealth.live/mindvision/assets/img/mv_camp.png";
  const image8 = "https://imagicahealth.live/mindvision/assets/img/posterBtn.png";
  const image9 = "https://imagicahealth.live/mindvision/assets/img/podcastBtn.png";

  const hoverClass = "transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg hover:brightness-105 ";
  // const hoverClass = "block transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg hover:brightness-105";

  // const hoverClass = "transition-transform duration-300 ease-in-out transform hover:scale-105 active:scale-105 hover:shadow-lg active:shadow-lg hover:brightness-105 active:brightness-105";
  // const hoverClass = "transition-transform duration-300 ease-in-out transform  sm:hover:scale-105 md:hover:scale-105 xl:hover:scale-15 hover:brightness-105 active:brightness-105";



  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 md:px-16 lg:px-24 cursor-pointer">
      {loading && <Loader />}
      <div className="mx-auto p-6 md:p-10 bg-gray-500 rounded-3xl w-full 
                sm:max-w-md md:max-w-2xl lg:max-w-xl xl:max-w-3xl">

        {/* Header */}
        <div className='flex justify-between items-center mb-8 -mt-3'>
          <div>
            <img src="https://imagicahealth.live/mindvision/images/logo.png" alt="Logo" className='w-36 md:ml-10 sm:w-36 md:w-42 h-10 sm:h-12 md:h-15' />
          </div>
          {/* <div className="sm:w-auto flex items-center justify-center md:mt-4 sm:mt-2 font-semibold px-4 sm:px-6 py-2 bg-gray-700 md:mr-10 text-gray-300 rounded-2xl hover:bg-gray-800 transition"
            onClick={Delete}>
            <Link to="/" className="flex items-center gap-2">
              <FiLogOut size={20} /> Log Out
            </Link>
          </div> */}
          <button className="sm:w-auto flex items-center justify-center gap-1 md:mt-4 mt-2 sm:mt-2 font-semibold px-3 sm:px-6 py-1.5 bg-gray-700 md:mr-10 text-gray-300 rounded-2xl hover:bg-gray-800 transition"
            onClick={Delete}>
            <FiLogOut size={20} className="flex items-center" /> Log Out
          </button>
        </div>

        {/* Images Column */}
        <div className="flex flex-col gap-7">
          <Link to="/page1">
            <img src={image1} alt="KYC Birthday" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page2">
            <img src={image2} alt="Independence Day" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/dashboard">
            <img src={image3} alt="KYC Reminder" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page4">
            <img src={image4} alt="Team KYC" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page5">
            <img src={image5} alt="Cannepsy" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page6">
            <img src={image6} alt="ATP" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page7">
            <img src={image7} alt="MV Camp" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page8">
            <img src={image8} alt="Poster" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>

          <Link to="/page9">
            <img src={image9} alt="Podcast" className={`w-full h-auto object-contain rounded-2xl ${hoverClass}`} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;
