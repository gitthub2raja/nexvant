import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-widget">
                        <Link to="/" className="footer-logo">
                            <i className="fas fa-cloud"></i>
                            Nexvant<span>Tech</span>
                        </Link>
                        <p className="footer-text">Nexvant Technologies is a premier cloud service provider delivering robust, scalable, and highly secure infrastructure solutions tailored for modern enterprises.</p>
                        <div className="social-links">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>

                    <div className="footer-widget">
                        <h4>Cloud Services</h4>
                        <ul className="footer-links">
                            <li><Link to="/services/public-cloud">Public Cloud</Link></li>
                            <li><Link to="/services/private-cloud">Private Cloud</Link></li>
                            <li><Link to="/services/hybrid-cloud">Hybrid Cloud</Link></li>
                            <li><Link to="/services/colocation">Colocation</Link></li>
                            <li><Link to="/services/disaster-recovery">Disaster Recovery</Link></li>
                        </ul>
                    </div>

                    <div className="footer-widget">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/about">Our Team</Link></li>
                            <li><Link to="/contact">Careers</Link></li>
                            <li><Link to="/">Privacy Policy</Link></li>
                            <li><Link to="/">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div className="footer-widget">
                        <h4>Contact Us</h4>
                        <ul className="contact-info">
                            <li>
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <h6>Head Office</h6>
                                    <p>No 6, Annai Sathya Street,<br />Suleeswaranpatti,<br />Pollachi - 642006</p>
                                </div>
                            </li>
                            <li>
                                <i className="fas fa-phone-alt"></i>
                                <div>
                                    <h6>Phone Number</h6>
                                    <p>8344442221</p>
                                </div>
                            </li>
                            <li>
                                <i className="fas fa-envelope"></i>
                                <div>
                                    <h6>Email Address</h6>
                                    <p>info@nexvanttech.com</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Nexvant Technologies. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
