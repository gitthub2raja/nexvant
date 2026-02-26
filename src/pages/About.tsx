import { useEffect } from 'react';
import AOS from 'aos';
import PageHeader from '../components/PageHeader';

const About = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <>
            <PageHeader title="About Nexvant Technologies" breadcrumb="About Us" />
            <section className="features-section" style={{ backgroundColor: 'var(--white)' }}>
                <div className="container">
                    <div className="features-content">
                        <div className="features-text" data-aos="fade-right">
                            <span className="section-subtitle">Who We Are</span>
                            <h2 className="section-title" style={{ marginBottom: '30px' }}>South India’s Leading Data Centre and Cloud Service Provider</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '16px', marginBottom: '20px' }}>Nexvant Technologies is a pioneer in bringing world-class robust network connectivity and high-speed data center services to modern businesses. Based securely out of our central facility, we are designed to be disaster-resistant and highly reliable.</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '16px' }}>We aim to empower small, medium, and enterprise-level businesses by reducing their IT infrastructural overheads through intelligent cloud solutions.</p>
                            <div style={{ marginTop: '40px' }}>
                                <a href="#teams" className="btn btn-primary">Meet Our Team</a>
                            </div>
                        </div>
                        <div className="features-image" data-aos="fade-left">
                            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" alt="About Us Server Room" style={{ borderRadius: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Embedded Simple Stats Section */}
            <section style={{ backgroundColor: 'var(--primary-color)', padding: '60px 0', color: 'white' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', textAlign: 'center' }}>
                    <div data-aos="fade-up" data-aos-delay="100">
                        <h3 style={{ fontSize: '48px', margin: '0 0 10px', color: 'white' }}>1k+</h3>
                        <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>Servers Hosted</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="200">
                        <h3 style={{ fontSize: '48px', margin: '0 0 10px', color: 'white' }}>99.9%</h3>
                        <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>Uptime SLA</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="300">
                        <h3 style={{ fontSize: '48px', margin: '0 0 10px', color: 'white' }}>24/7</h3>
                        <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>Active Support</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="400">
                        <h3 style={{ fontSize: '48px', margin: '0 0 10px', color: 'white' }}>50+</h3>
                        <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>Tech Partners</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
