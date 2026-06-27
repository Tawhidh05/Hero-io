import React from 'react';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <Navbar/>
          <div className='bg-gray-100 p-20'>
                    <div className='flex flex-col items-center'>
                        <img src="/error-404.png" />
                        <div>
                    <div className='flex flex-col items-center pt-12'>
                        <h1 className='text-4xl font-bold text-[#001931] pb-4'>Oops, page not found!</h1>
                        <p className='text-md font-normal text-[#627382] pb-4'>The page you are looking for is not available.</p>
                        <Link to='/' className="btn shadow-none border-none bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
                    Go Back!</Link>
                    </div>
                        </div>
                    </div>
             </div>
             <Footer/>   
        </div>
    );
};

export default ErrorPage;