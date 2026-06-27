import React, { useState } from 'react';
import '../../index.css'
import { IoLogoGithub } from "react-icons/io5";
import LogoPng from "../../assets/logo.png";
import { Link, NavLink } from 'react-router';

const links = [
  { path: '/', label: 'Home' },
  { path: '/Apps', label: 'Apps' },
  { path: '/Installation', label: 'Installation' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const getNavClass = ({ isActive }) =>
    `transition-all duration-200 ${
      isActive
        ? 'text-[#632EE3] font-bold border-b-2 border-[#632EE3]'
        : 'text-black hover:text-[#9F62F2]'
    }`;

  return (
    <div className="navbar bg-white pr-20 pl-20">

      {/* ── Navbar Start ── */}
      <div className="navbar-start">

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 text-black rounded focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>

          {/* Mobile Dropdown Menu */}
          {menuOpen && (
            <ul className="menu menu-sm absolute bg-white rounded-box z-10 mt-3 w-52 p-2 shadow">
              {links.map(({ path, label }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    className={getNavClass}
                    onClick={() => setMenuOpen(false)} 
                    end={path === '/'}                 
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>

      <img className='w-10 h-10' src={LogoPng} alt="logo" />
        <Link to="/" className="font-bold text-md pl-1 bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          HERO.IO
        </Link>
      </div>

      {/* ── Navbar Center (Desktop) ── */}
      <div className="navbar-center hidden lg:flex text-sm font-medium gap-10">
        {links.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            className={getNavClass}
            end={path === '/'}   // ← prevents "/" matching every route
          >
            {label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-end">
        <Link to='https://github.com/Tawhidh05/Hero-io' className="btn shadow-none border-none bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
          <IoLogoGithub className="text-xl" />
          Contribute
        </Link>
      </div>

    </div>
  );
};

export default Navbar;