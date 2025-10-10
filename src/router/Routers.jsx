
import { createBrowserRouter } from 'react-router';
import Root from '../pages/root/Root';
import { Component } from 'lucide-react';
import Home from '../pages/home/Home';

import Install from '../pages/Installation/Install';
import axios from 'axios';
import App from '../pages/app/App';
import Landingpage from '../pages/Landing/Landingpage';

export const router=createBrowserRouter([{
      path:'/',
      Component:Root ,
      errorElement:<p>404 error page not found</p>,
      children:[
        {
            index:true,
            loader:()=>axios.get('appData2.json'),
            Component:Home
        },{
            path:"app",
            loader:()=>fetch('appData.json').then(res=>res.json()),
            Component:App
        },
        {
            path:"installation",
            loader:()=>fetch('appData.json'),
            Component:Install
        },
        {
            path:'app/landing/:id',
            loader:()=>fetch('appData.json').then(res=>res.json()),
            Component:Landingpage
        }
      ]
}])

