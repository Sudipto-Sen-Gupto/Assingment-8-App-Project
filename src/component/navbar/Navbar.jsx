import React from 'react';
import logo from '../../assets/logo.png'
import { NavLink } from 'react-router';
import './nav.css'
import { Github } from 'lucide-react';

const Navbar = () => {
    const list=<div className='grid grid-cols-1 gap-6 md:grid-cols-3 text-[20px]'>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"app"}>Apps</NavLink>
        <NavLink to={"installation"}>Installation</NavLink>
    </div>

    return (
        <div className='max-w-[1400px] mx-auto'>
            <div class="navbar bg-base-100 shadow-sm">
  <div class="navbar-start">
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabindex="0"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {
            list
        }
      </ul>
    </div>
    <a class="btn btn-ghost text-xl "><img src={logo} className='h-[50px] w-[50px]' alt="" /><span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>HERO.IO</span></a>
  </div>
  <div class="navbar-center hidden lg:flex">
    <ul class="menu menu-horizontal px-1">
           {
            list
           }
    </ul>
  </div>
  <div class="navbar-end">
    <a class="btn  bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white" href='https://github.com/Sudipto-Sen-Gupto'><Github className='text-blue-600 bg-white rounded-full p-1' /> Contribute</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;