import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import AOS from 'aos';
import TechnologyPartners from '../components/TechnologyPartners';
import NTServices from '../components/NTServices';

const Home = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }, []);

    return (
        <>
            {/* Hero Slider */}
            <section className="hero-section">
                <Swiper
                    modules={[Autoplay, EffectFade, Navigation]}
                    effect="fade"
                    loop={true}
                    speed={1000}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    navigation
                    style={{ width: '100%', height: '100%' }}
                    className="mySwiper"
                >
                    {/* Slide 1 */}
                    <SwiperSlide className="hero-slide">
                        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1920')" }}></div>
                        <div className="hero-overlay"></div>
                        <div className="container">
                            <div className="hero-content">
                                <span className="hero-subtitle">Welcome to Nexvant Technologies</span>
                                <h1 className="hero-title">Empowering Your Business with <br /><span>Cloud Solutions</span></h1>
                                <p className="hero-desc">We deliver cutting-edge cloud infrastructure, professional consulting, and managed services to accelerate your digital transformation.</p>
                                <div className="hero-btn-group">
                                    <Link to="/contact" className="btn btn-primary">Get Started</Link>
                                    <Link to="/services" className="btn btn-white" style={{ marginLeft: '15px', border: '2px solid var(--primary-color)' }}>Our Services</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    {/* Slide 2 */}
                    <SwiperSlide className="hero-slide">
                        <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')" }}></div>
                        <div className="hero-overlay"></div>
                        <div className="container">
                            <div className="hero-content">
                                <span className="hero-subtitle">Secure & Scalable Infrastructure</span>
                                <h1 className="hero-title">The Perfect Environment for <br /><span>Your Data</span></h1>
                                <p className="hero-desc">Experience 99.99% uptime with our state-of-the-art data centers, built to handle your most demanding workloads.</p>
                                <div className="hero-btn-group">
                                    <Link to="/about" className="btn btn-primary">Discover More</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </section>

            {/* NT Infotech Services Interactive Grid */}
            <NTServices />

            {/* Features / About Section */}
            <section className="features-section">
                <div className="container">
                    <div className="features-content">
                        <div className="features-image" data-aos="fade-right">
                            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" alt="Cloud Infrastructure" />
                            <div className="floating-element" style={{ bottom: '-20px', right: '-20px', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                                <h4 style={{ color: 'var(--primary-color)', fontSize: '24px' }}>10+ Years</h4>
                                <p style={{ margin: 0, fontWeight: 500 }}>Industry Experience</p>
                            </div>
                        </div>

                        <div className="features-text" data-aos="fade-left">
                            <span className="section-subtitle">Why Choose Us</span>
                            <h2 className="section-title" style={{ marginBottom: '30px' }}>We Provide the Best Customer Service & Tech Infrastructure</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '16px' }}>At Nexvant Technologies, we believe in delivering high-speed, secure, and reliable IT infrastructures. Our team of experts ensures your transition to the cloud is seamless.</p>

                            <div className="feature-list">
                                <div className="feature-item">
                                    <div className="feature-item-icon"><i className="fas fa-shield-alt"></i></div>
                                    <div>
                                        <h4>High Security</h4>
                                        <p>Enterprise-grade security protocols ensuring your data remains uncompromised.</p>
                                    </div>
                                </div>
                                <div className="feature-item">
                                    <div className="feature-item-icon"><i className="fas fa-headset"></i></div>
                                    <div>
                                        <h4>24/7 Support</h4>
                                        <p>Dedicated around-the-clock technical assistance from our expert engineers.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Partners Slider */}
            <TechnologyPartners />

            {/* Call to Action Banner */}
            <section className="cta-section" data-aos="zoom-in">
                <div className="container">
                    <h2>Ready to Upgrade Your Infrastructure?</h2>
                    <p>We'll design the perfect cloud services environment for your business.</p>
                    <Link to="/contact" className="btn btn-white">Contact Us Today</Link>
                </div>
            </section>
        </>
    );
};

export default Home;
