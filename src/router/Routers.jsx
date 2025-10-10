
import { createBrowserRouter } from 'react-router';
import Root from '../pages/root/Root';
import { Component } from 'lucide-react';
import Home from '../pages/home/Home';

import Install from '../pages/Installation/Install';
import axios from 'axios';
import App from '../pages/app/App';
import Landingpage from '../pages/Landing/Landingpage';
import error from "..//assets/error-404.png"
export const router=createBrowserRouter([{
      path:'/',
      Component:Root ,
     
      children:[
        {
            index:true,
            loader:()=>axios.get('/appData2.json'),
            Component:Home,
            hydrateFallbackElement:<p>Loading data</p>,
            errorElement:<div className=' mt-32'><img src={error} className='mx-auto'/>
           <div className='text-center p-5'>
             <h1 className='text-4xl font-bold my-3'>!Opps page not founded</h1><p>The page you are looking for is not available.</p>
           </div>
           </div>
        },{
            path:"app",
            loader:()=>fetch('/appData.json').then(res=>res.json()),
            Component:App,
             
        },
        {
            path:"installation",
            loader:()=>fetch('/appData.json'),
            Component:Install,
            
        },
        {
            path:'app/landing/:id',
            loader:()=>fetch('/appData.json').then(res=>res.json()),
            Component:Landingpage,
            
        },{
            path:'*',
            element:<div className=' mt-32'><img src={error} className='mx-auto'/>
           <div className='text-center p-5'>
             <h1 className='text-4xl font-bold my-3'>!Opps page not founded</h1><p>The page you are looking for is not available.</p>
           </div>
           </div>
        }
      ]
}])

