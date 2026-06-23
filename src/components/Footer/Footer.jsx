import React from 'react';
import LogoPng from "../../assets/logo.png";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
    return (
<footer className="footer sm:footer-horizontal bg-[#001931] text-neutral-content p-10 ">
  
    <div>
        <img className='w-10 h-10' src={LogoPng} alt="" />
        <a className="font-bold text-md pl-1 text-white">HERO.IO</a>
      </div>
  
  <nav className='lg:pl-300'>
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