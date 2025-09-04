import { Outlet } from 'react-router';
import Navbar from '../Components/Shared/NavBer/Navbar';
import Footer from '../Components/Shared/Footer/Footer';


const HomeLayouts = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
             <Footer />
        </div>
    );
};

export default HomeLayouts;