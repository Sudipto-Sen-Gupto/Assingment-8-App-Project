import React from 'react';
import { useState } from 'react';
import { useLoaderData } from 'react-router';
import Appcard from '../Appcard/Appcard';
import appError from "../../assets/App-Error.png"
const App = () => {
     const data2=useLoaderData();
     const [card,setCard]=useState(data2);
     const [search,setSearch]=useState('');
             
     const handleChange=(e)=>{
           const value=e.target.value.toLowerCase();
            setSearch(value)

         const newValue= data2.filter(d=>d.title.toLowerCase().includes(value))
        
              setCard(newValue);
         
         
     }

    return (
        <div className='max-w-[1100px] mx-auto my-10 '>
            <div className='p-5'>
                <div className='text-center'>
                <h1 className='text-4xl font-bold'>Our All Applications</h1>
                <p className='my-4'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className='flex justify-between items-center'>
                <h1>({card.length})Apps Founded</h1>
               
               <input type="text"  onChange={handleChange} value={search} placeholder={` Search Apps`}
  className="border border-black rounded-md px-3 py-2 mt-3 w-80"
/>
            </div>
            </div>
            <div className="bg-gray-200 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4  ">
                   {card.length > 0 ? (
          card.map((app) => <Appcard key={app.id} data2={app} />)
        ) : (
          <div className='md:flex items-center'><img src={appError}  alt="" />
          <p className='text-2xl font-bold'>!OOPPSS Apps not founded</p></div>
        )}
            </div>
        </div>
    );
};

export default App;