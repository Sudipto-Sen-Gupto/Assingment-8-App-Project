import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoreData, removeFromDB } from '../utility/utitlity';

import { Download, Star } from 'lucide-react';
import { toast } from 'react-toastify';

const Install = () => {
    const data4=useLoaderData();
    const [dat,setDat]=useState([])
    const [sort,setSort]=useState([])
    useEffect(()=>{
         const loadData=getStoreData();
          const intId=loadData.map(int=>parseInt(int))
          console.log(intId);
          const newData=data4.filter(app=>intId.includes(app.id))
          setDat(newData);
    },[])
    const handleUninstall = (id) => {
    const updatedData = removeFromDB(id);
    const newDat = dat.filter(app => app.id !== id); 
    setDat(newDat); 
    toast("App uninstalled");
}


    const handleClick=(type)=>{
        setSort(type)
         if(type === "title") {
    const sortedData = [...dat].sort((a, b) => a.title.localeCompare(b.title));
    setDat(sortedData);
}
         if(type==="rating"){
            const sortRate=[...dat].sort((a,b)=>a.ratingAvg-b.ratingAvg)
            setDat(sortRate);
         }
    }
    return (
            <div>
        <div className='max-w-[1400px] mx-auto my-20'>
           <div className='text-center p-5 my-10'><h1 className='font-bold text-3xl my-3'>Your Installed Apps</h1>
           <p>Explore All Trending Apps on the Market developed by us</p></div>
            <div>
               <div className='flex justify-between items-center p-3 '>
                 <h1 className='font-bold text-[20px] my-4'>{dat.length} Apps founded</h1>
                 <div class="dropdown dropdown-bottom dropdown-center">
  <div tabindex="0" role="button" class="btn m-1">Sort By:{sort} ⬇️</div>
  <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>handleClick("title")}><a>Title</a></li>
    <li onClick={()=>handleClick("rating")}><a>Rating</a></li>
  </ul>
</div>
               </div>
        {
              dat.map(d=>
                
                    <div key={d.id}className='bg-gray-100 p-5 '>
                    <div className='flex   justify-between items-center bg-white p-4'>
                        <div className='flex gap-5 items-center'>
                            <div><img src={d.image} className='w-[50px] h-[50px]' alt="" /></div>
                        <div className='flex gap-10'>
                            <div>
                            <h1>{d.title}</h1>

                            <div className='flex gap-10'>
                                 <p className='flex'><Download className='text-green-600'/>{d.downloads}</p>
                                <p className='flex'><Star className='text-orange-400'/>{d.ratingAvg}</p>
                            </div>
                           
                        </div>
                        
                        </div>
                        </div>
                        <button class="btn bg-green-500 text-white my-3"  onClick={() => handleUninstall(d.id)}>UnInstall</button>
                    </div>
                    
                </div>
               
              )
        }
      </div>
           
        </div></div>
    );
};

export default Install;