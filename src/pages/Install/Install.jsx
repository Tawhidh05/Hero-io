import React from 'react';

const Install = () => {
    return (
        <div>
          <div className='bg-gray-100 p-20'>
                    <div className='flex flex-col items-center'>
                        <h1 className='text-4xl font-bold text-[#001931] pb-4'>Your Installed Apps</h1>
                    <p className='text-md font-normal text-[#627382] pb-4'>Explore All Trending Apps on the Market developed by us</p>
                    </div>
                    <div className='bg-gray-100 flex justify-center h-96'>
                        <h1 className='text-[#001931] font-semibold text-xl'>No apps found</h1>
                    </div>
             </div>   
        </div>
    );
};

export default Install;