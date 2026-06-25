import React from 'react';
import '../../index.css'
import { IoLogoGithub } from "react-icons/io5";
import LogoPng from "../../assets/logo.png";
import { NavLink } from 'react-router';

const Navbar = () => {
   
    return (
    <div className="navbar bg-white  pr-20 pl-20">
        
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="bg-black lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Item 1</a></li>
        <li>
          <a>Parent</a>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </li>
        <li><a>Item 3</a></li>
      </ul>
    </div>
    <img className='w-10 h-10' src={LogoPng} alt="" />
    <a className="font-bold text-md pl-1 bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</a>
  </div>
  <div className="navbar-center hidden lg:flex text-black text-sm font-medium gap-10">
      <NavLink to='/' className='isActive'>Home</NavLink>
      <NavLink to='/Apps'>Apps</NavLink>
      <NavLink to="/Installation">Installation</NavLink>
  </div>
  <div className="navbar-end">
    <a className="btn shadow-none border-none bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
    <IoLogoGithub className="text-xl" />
    Contribute</a>
  </div>
</div>
    );
};

export default Navbar;