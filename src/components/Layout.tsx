import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

const Layout = () => {
    return (
        <>
            <Header />
            <main style={{ minHeight: '60vh' }}>
                <Outlet />
            </main>
            <Footer />
            {/* ScrollToTop ensures that navigating to new pages scrolls perfectly back to top */}
            <ScrollToTop />
        </>
    );
};

export default Layout;
