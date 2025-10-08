
import Banner from '../banner/Banner';
import Homecards from '../hCards.jsx/Homecards';
const Home = () => {
   
    return (
        <div className='max-w-[1400px] mx-auto'>
           <Banner></Banner>
           <Homecards></Homecards>
        </div>
    );
};

export default Home;