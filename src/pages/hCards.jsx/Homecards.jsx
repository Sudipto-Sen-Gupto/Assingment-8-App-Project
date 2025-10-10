import { useLoaderData } from "react-router";
import Homecard from "../homecard/Homecard";
import { Link } from 'react-router';
const Homecards = () => {
    const cardData=useLoaderData();
    // console.log(cardData);
   const data=cardData.data
   
    return (
        <div className=' my-10'>
           <div className='text-center'>
             <h1 className='text-4xl font-bold'>Trending Apps</h1>
             <p className='text-gray-500 my-5'>Explore All Trending Apps on the Market developed by us</p>
           </div>
          <div className="bg-gray-200 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-4  ">
            {
                data.map(datum=><Homecard key={datum.id} datum={datum}></Homecard>)
            }
             
          </div>
               <div className="flex justify-center">
                <Link to='app'>
                <button class="btn text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]">Show all</button>
                </Link></div>
        </div>
    );
};

export default Homecards;