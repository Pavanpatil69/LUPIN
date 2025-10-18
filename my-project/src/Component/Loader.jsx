import React from 'react'
import { CircularProgress } from '@mui/material';

const Loader = () => {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-gray-50 z-50">
            <div className="w-20 h-20 border-8 border-black border-t-transparent rounded-full animate-spin"></div>
            <h1 className="mt-6 text-black font-signika text-lg">
                Loading...
            </h1>
        </div>

        // <div className="fixed inset-0 flex flex-col items-center justify-center h-screen bg-black/70 z-[9999]">
        //   <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
        //   <h1 className="mt-6 text-white font-signika text-lg">
        //     Loading...
        //   </h1>
        // </div>

    );
};
export default Loader
