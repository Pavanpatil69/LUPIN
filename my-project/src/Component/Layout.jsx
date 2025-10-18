import Navbar from '../Pages/Navbar'
import { Outlet } from 'react-router-dom'
import AnimatedBG from './AnimatedBG'

const Layout = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <AnimatedBG /> 

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-12 py-6 flex justify-center">
          <div className="w-full max-w-[1400px]">
            <Outlet />
          </div>
        </main> ``
      </div>
    </div>
  )
}

export default Layout
