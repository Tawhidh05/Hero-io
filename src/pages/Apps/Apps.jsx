import React from 'react';
import AppsCard from '../../components/AppsCard/AppsCard';
import { useLoaderData } from 'react-router';

const Apps = () => {
    const apps = useLoaderData()
    return (
        <div>
          <div className='bg-gray-100 p-20'>
                    <div className='flex flex-col items-center'>
                        <h1 className='text-4xl font-bold text-[#001931] pb-4'>Our All Applications</h1>
                    <p className='text-md font-normal text-[#627382] pb-4'>Explore All Apps on the Market developed by us. We code for Millions</p>
                    </div>
                    <div>
                        <p className='text-[#001931] font-bold'>({apps.length}) Apps</p>
                    </div>
                    <div className='grid grid-cols-1 gap-6 w-full max-w-8xl md:grid-cols-3 lg:grid-cols-4 pt-12'>
                    {apps.map((app) => (
                    <AppsCard key={app.id} name={app.title} image={app.image} rating={app.ratingAvg} downloads={app.downloads} />  
                    ))}
                </div>
             </div>   
        </div>
    );
};

export default Apps;

