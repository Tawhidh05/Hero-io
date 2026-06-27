import React from 'react';
import LogoPng from "../../assets/logo.png";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
    return (

      // <footer className='footer bg-[#001931] text-neutral-content h-64 items-center'>
      //     <div className='grid grid-cols-2 p-10'>
      //     <div className='flex flex-col pt-10 '>
      //     <img className='w-10 h-10' src={LogoPng} alt="" />
      //     <a className="font-bold text-md text-white pt-3">HERO.IO</a>
      //     </div>
      //     <div className='grid grid-flow-row justify-items-end p-10'>
      //       <h6 className="footer-title text-white">Social Links</h6>
      //         <div className="flex gap-6">
      //           <a>
      //             <FaXTwitter size={20}/>
      //           </a>
      //           <a>
      //             <FaLinkedinIn size={20}/>
      //           </a>
      //           <a>
      //             <FaFacebook size={20}/>
      //           </a>
      //         </div>
      //     </div>
      //     </div>
      //     <hr className="border-t border-gray-600 h-screen" />
      //     <h1 className='footer-title items-center text-white'>Copyright © 2025 - All right reserved</h1>
      // </footer>
 <footer className="footer sm:footer-horizontal bg-[#001931] text-neutral-content p-10 ">
  
    <div>
        <img className='w-10 h-10' src={LogoPng} alt="" />
        <a className="font-bold text-md pl-1 text-white">HERO.IO</a>
        <h1 className='footer-title'>Copyright © 2026 - All right reserved</h1>
      </div>
  
  <nav className='flex flex-col items-end ml-auto pr-10'>
    <h6 className="footer-title text-white">Social Links</h6>
    <div className="grid grid-flow-col gap-4">
      <a>
        <FaXTwitter size={20}/>
      </a>
      <a>
        <FaLinkedinIn size={20}/>
      </a>
      <a>
        <FaFacebook size={20}/>
      </a>
    </div>
  </nav>

</footer> 
    );
};

export default Footer;