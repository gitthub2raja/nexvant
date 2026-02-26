import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <div className="top-bar">
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="top-bar-info" style={{ display: 'flex', gap: '20px' }}>
                        <span><i className="fas fa-envelope"></i> info@nexvanttech.com</span>
                        <span><i className="fas fa-phone-alt"></i> +91 8344442221</span>
                    </div>
                    <div className="top-bar-social">
                        <span>Follow Us: </span>
                        <a href="#" style={{ color: 'white', marginLeft: '10px' }}><i className="fab fa-linkedin"></i></a>
                        <a href="#" style={{ color: 'white', marginLeft: '10px' }}><i className="fab fa-twitter"></i></a>
                    </div>
                </div>
            </div>

            <header className="header" style={{ boxShadow: isScrolled ? '0 5px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}>
                <div className="container">
                    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0' }}>
                        <Link to="/" className="logo">
                            <i className="fas fa-cloud"></i>
                            Nexvant<span>Tech</span>
                        </Link>
                        <ul className="nav-menu" style={{ display: 'flex', gap: '30px', listStyle: 'none', margin: 0, padding: 0 }}>
                            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
                            <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Link></li>
                            <li><Link to="/services" className={location.pathname.includes('/services') ? 'active' : ''}>Cloud Service</Link></li>
                            <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact Us</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;
