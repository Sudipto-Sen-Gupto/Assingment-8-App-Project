import React from 'react';
import { Download,Star } from 'lucide-react';
import { Link } from 'react-router';

const Homecard = ({datum}) => {
    // console.log(datum);
    const {id,image,title,downloads,ratingAvg}=datum;
    return (
        <div className='mx-auto'>
            <Link to={`app/landing/${id}`}>
            <div className='w-full rounded-2xl p-4 bg-white m-4  '>
            <img src={image} alt="" className='w-[170px] h-[170px] mx-auto' />
            <h1 className='text-center text-xl font-bold my-2'>{title}</h1>
            <div className='flex items-center justify-between'>
                <h2 className='flex items-center bg-[#F1F5E8] text-[#00D390]'> <Download />{downloads}</h2>
                <h2 className='flex bg-[#FFF0E1] text-[#FF8811]'>
                     <Star />{
                        ratingAvg
                    }
                </h2>
                    
                    
            </div>
        </div>
            </Link>
               
        </div>
    );
};

export default Homecard;