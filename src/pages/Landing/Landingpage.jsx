import React, { useState,useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { Download, Star, ThumbsUp } from 'lucide-react';
import Chart from '../chart/Chart';
import { toast } from 'react-toastify';
import { addToDB,getStoreData } from '../utility/utitlity';

const Landingpage = () => {
    const {id}=useParams();
    const intId=parseInt(id)
    console.log(intId);
    const data3=useLoaderData();
   console.log(data3);
    const singleData=data3.find(appData=>appData.id===intId);
    console.log(singleData.title);
    const {image,title,companyName,ratingAvg,downloads,reviews,ratings,description}=singleData;
    
    
    const [installed, setInstalled] = useState(false);

     useEffect(() => {
    const storedApps = getStoreData(); 
    if (storedApps.includes(intId)) {
      setInstalled(true);
    }
    return setInstalled(false)
  }, [intId]);

    const handleClick=(id)=>{
          
           setInstalled(true);
          toast(` ${title} install `)
         addToDB(id)
    }

    

    
    return (
        
            <div className='max-w-[1400px] mx-auto'>
           <div className='p-4 md:flex gap-20 items-center'>
            <div >
                <img src={image} className='w-[300px] h-[300px] mx-auto'  alt=""  />
            </div>
            <div >
                <div className='my-4'><h1 className='text-2xl font-bold'>{title}</h1>
                <p>developedBy : <span className='text-purple-500'>{companyName}</span></p><hr /></div>
                <div className='flex gap-20'>
                    <div>
                       <Download className='text-green-500'/>
                      <p>downloads</p>
                      <h1 className='text-2xl font-bold'>{downloads}</h1>
                    </div>
                    
                    <div> <Star className='text-orange-400'/>
                      <p>Average ratings</p>
                      <h1 className='text-2xl font-bold'>{ratingAvg}</h1></div>
                      <div>  <ThumbsUp className='text-white bg-purple-400 p-1'/>
                      <p>Total reviews</p>
                      <h1 className='text-2xl font-bold'>{reviews}</h1></div>
                </div>
                 <button class="btn bg-green-500 text-white my-3" onClick={()=>handleClick(id) } disabled={installed}>{installed ? "Installed" : "Install Now (291MB)"}</button>
            </div>
                   
           </div>
                  
                  <div>
                    <Chart ratings={ratings}></Chart>
                  </div>
                  <div className='my-5 p-5 text-justify'>
                        <h1 className='font-bold'>Description</h1>
                        <p>{description}</p>
                  </div>
        </div>
        
        
    );
};

export default Landingpage;