import React from 'react';
// import { useLoaderData } from 'react-router';
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaAppStoreIos } from "react-icons/fa";
import AppsCard from '../../components/AppsCard/AppsCard';
import { Link, useLoaderData } from 'react-router';
import Apps from '../Apps/Apps';


const Home = () => {
    const apps = useLoaderData()
    return (
        <>
            <div className='flex flex-col justify-center bg-white pt-12'>
                <section className='w-full'>
                    <div className='text-[#001931] text-5xl font-bold text-center pb-4'>
                        <p className='pb-3'>We Build</p> 
                        <p><span className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</p>
                    </div>
                    <p className='text-[#627382] text-center'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br/> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                    <section className='flex justify-center gap-2 pt-4 pb-12'>
                    <button className='btn btn-outline btn-neutral text-[#001931] font-semibold text-lg  pointer-events-none'>
                        <IoLogoGooglePlaystore /> Google Play
                    </button>
                    <button className='btn btn-outline btn-neutral text-[#001931] font-semibold text-lg  pointer-events-none'>
                        <FaAppStoreIos/> App Store
                    </button>
                  </section>
                    <div className='flex justify-center items-center pl-4 pr-4'>
                    <img src="/hero.png" alt='hero-img'/>
                    </div>
                    <div className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] p-12 flex flex-col items-center  '>
                        <h1 className='text-5xl font-bold pb-6'>Trusted by Millions, Built for You</h1>
                    <section className='grid grid-cols-3 gap-6 w-full max-w-5xl'>

                    <div className='info text-center text-white'>
                    <p className='text-md opacity-80 pt-3'>Total Downloads</p>
                    <h1 className='text-5xl font-bold pt-3'>30M</h1>
                    <p className='text-md opacity-80 pt-3'>21% more than last month</p>
                    </div>

                    <div className='info text-center text-white'>
                    <p className='text-md opacity-80 pt-3'>Total Reviews</p>
                    <h1 className='text-5xl font-bold pt-3'>800K</h1>
                    <p className='text-md opacity-80 pt-3'>46% more than last month</p>
                    </div>

                   <div className='info text-center text-white'>
                    <p className='text-md opacity-80 pt-3'>Active Apps</p>
                    <h1 className='text-5xl font-bold pt-3'>120+</h1>
                    <p className='text-md opacity-80 pt-3'>31 more will Launch</p>
                    </div>
                    </section>
                    </div>
                </section>
                <div className='bg-gray-100 p-20 flex flex-col items-center'>
                    <h1 className='text-4xl font-bold text-[#001931] pb-4'>Trending Apps</h1>
                    <p className='text-md font-normal text-[#627382] pb-4'>Explore All Trending Apps on the Market developed by us</p>
                    <div className='grid grid-cols-1 gap-6 w-full max-w-8xl md:grid-cols-3 lg:grid-cols-4 pt-12'>
                    {apps.map((app) => (
                    <AppsCard key={app.id} name={app.title} image={app.image} rating={app.ratingAvg} downloads={app.downloads} />  
                    ))}
                </div>
                </div>
            </div>
            <div className='bg-gray-100 pb-12 flex justify-center'>
                <Link to='Apps' className="btn shadow-none border-none bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
                    Show All</Link>
            </div>
        </>
    );
};

export default Home;