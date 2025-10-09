import React from 'react';
import { useLoaderData } from 'react-router';
import Appcards from '../Appcards/Appcards';
const App = () => {
    const data2=useLoaderData();
    
    console.log(data2);
    return (
        <div className='max-w-[1400px] mx-auto my-10'>
            <div className='text-center'>
                <h1 className='text-4xl font-bold'>Our All Applications</h1>
                <p className='my-4'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className='flex justify-between items-center'>
                <h1>()Apps Founded</h1>
               
               <input type="text" placeholder={` Search Apps`}
  className="border border-black rounded-md px-3 py-2 mt-3 w-80"
/>
            </div>
            <div className="bg-gray-200 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4  ">
                   {
                    data2.map((data2)=><Appcards data2={data2}></Appcards>)
                   }
            </div>
        </div>
    );
};

export default App;