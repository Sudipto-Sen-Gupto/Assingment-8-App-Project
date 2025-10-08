import React from 'react';
import banner from "../../assets/hero.png"
import playStore from '../../assets/Group1.png';
import app from '../../assets/Group2.png'

const Banner = () => {
    return (
        <div className='max-w-[1400px] mx-auto text-center mt-6'>
            
                <h1 className='text-6xl font-bold'>We Build <br />
 <span className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
 <p className='text-center my-6'>At HERO.IO  we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
        <div className='my-6'>
            <button class="btn mr-6"><a href="https://play.google.com/store/games?hl=en" className='flex items-center '><img src={playStore} alt="" />Google Play Store</a></button>
            <button class="btn"><a href="https://www.apple.com/app-store/" className='flex items-center mr-2'><img src={app} alt="" />App Store</a></button>
        </div>
            
            <img src={banner} className='mx-auto h-[400px] w-[40rem] px-3' alt="" />
            <div className='bg-linear-to-r from-[#632EE3] to-[#9F62F2]'>
                <h1 className='text-5xl text-white p-4 font-bold'>Trusted by Millions, Built for You</h1>
                <div className='text-white p-4  grid grid-cols-1 md:grid-cols-3 justify-between'><p>Total Downloads</p>
                <p>Total Reviews</p>
                <p>Active apps</p></div>
           
            <div className='text-white text-5xl my-5 font-bold grid grid-cols-1 md:grid-cols-3 justify-between'>
                <h1>29.6M</h1>
                <h1>906K</h1>
                <h1>132+</h1>
            </div>
            <div className='text-white p-3 my-5 grid grid-cols-1 md:grid-cols-3 justify-between'>
               <p>21% more than last month</p>
               <p>46% more than last month</p>
               <p>31 more will Launch</p>
            </div> </div>
        </div>
    );
};

export default Banner;