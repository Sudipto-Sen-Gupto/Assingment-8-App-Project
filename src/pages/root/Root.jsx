
import Navbar from '../../component/navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../component/Footer/Footer';
import { Suspense } from 'react';
const Root = () => {
    
    return (
        <div>
            <Navbar></Navbar>
           <Suspense fallback={<p>data loading...</p>}> <Outlet></Outlet></Suspense>
            <Footer></Footer>
        </div>
    );
};

export default Root;