// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import './App.css';
// import Login from './Pages/Login';
// import Dashboard from './Pages/Dashboard';
// import { ToastContainer } from 'react-toastify';
// import Doctor from './Pages/Doctor';
// import Layout from './Component/Layout';
// import DashBirthday from './Component/DashBirthday';
// import Photo from './Pages/Photo';
// import Poster from './Pages/Poster';
// import NewPoster from './Pages/NewPoster';
// import Final from './Pages/Final';
// import NewPost from './Pages/NewPost';
// import NotFound from './Pages/NotFound';
// import AnimatedBG from './Component/AnimatedBG';
// import ErrorBoundary from './Component/ErrorBoundary';

// function App() {
//   const Auth = localStorage.getItem("Authentication");

//   return (
//     <div className="relative w-full min-h-screen">

//       <AnimatedBG />

//       <div className="relative z-10">
//         <BrowserRouter>
//           <ErrorBoundary>
//             <Routes>
//               <Route path="/home" element={<Dashboard />} />
//               <Route path="/" element={<Login />} />
//               <Route path="/*" element={<NotFound />} />
//               <Route element={<Layout />}>
//                 <Route path="/dashboard" element={<DashBirthday />} />
//                 <Route path="/doctor" element={<Doctor />} />
//                 <Route path="/photo" element={<Photo />} />
//                 <Route path="/poster" element={<Poster />} />
//                 <Route path="/new-poster" element={<NewPoster />} />
//                 <Route path="/new-post" element={<NewPost />} />
//                 <Route path="/final" element={<Final />} />
//               </Route>
//             </Routes>
//           </ErrorBoundary>
//         </BrowserRouter>
//       </div>

//       <ToastContainer position="top-center" />
//     </div>
//   );
// }

// export default App;



import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import './index.css'; 
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import { ToastContainer } from 'react-toastify';
import Doctor from './Pages/Doctor';
import Layout from './Component/Layout';
import DashBirthday from './Component/DashBirthday';
import Photo from './Pages/Photo';
import Poster from './Pages/Poster';
import NewPoster from './Pages/NewPoster';
import Final from './Pages/Final';
import NewPost from './Pages/NewPost';
import NotFound from './Pages/NotFound';
import AnimatedBG from './Component/AnimatedBG';
import ErrorBoundary from './Component/ErrorBoundary';
import Protection from './Component/Protection';

function App() {
  return (
    <div className="relative w-full min-h-screen">
      <AnimatedBG />

      <div className="relative z-10">
        <BrowserRouter>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/*" element={<Protection> <NotFound /> </Protection>} />

              <Route
                path="/home"
                element={
                  <Protection>
                    <Dashboard />
                  </Protection>
                }
              />

              <Route element={<Layout />}>
                <Route
                  path="/dashboard"
                  element={
                    <Protection>
                      <DashBirthday />
                    </Protection>
                  }
                />
                <Route
                  path="/doctor/:id"
                  element={
                    <Protection>
                      <Doctor />
                    </Protection>
                  }
                />
                <Route
                  path="/photo"
                  element={
                    <Protection>
                      <Photo />
                    </Protection>
                  }
                />
                <Route
                  path="/poster"
                  element={
                    <Protection>
                      <Poster />
                    </Protection>
                  }
                />
                <Route
                  path="/new-poster"
                  element={
                    <Protection>
                      <NewPoster />
                    </Protection>
                  }
                />
                <Route
                  path="/new-post"
                  element={
                    <Protection>
                      <NewPost />
                    </Protection>
                  }
                />
                <Route
                  path="/final"
                  element={
                    <Protection>
                      <Final />
                    </Protection>
                  }
                />
              </Route>
            </Routes>
          </ErrorBoundary>
        </BrowserRouter>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default App;
