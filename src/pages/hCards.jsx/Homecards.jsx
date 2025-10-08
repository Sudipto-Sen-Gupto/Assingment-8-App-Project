import { useLoaderData } from "react-router";


const Homecards = () => {
    const cardData=useLoaderData();
   const data=cardData.data

    return (
        <div className='my-10'>
           <div className='text-center'>
             <h1 className='text-4xl font-bold'>Trending Apps</h1>
             <p className='text-gray-500 my-5'>Explore All Trending Apps on the Market developed by us</p>
           </div>
          <div>
            {
                data.map(datum=><p>{datum.size}</p>)
            }
          </div>
               
        </div>
    );
};

export default Homecards;