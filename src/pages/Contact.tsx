import { useEffect } from 'react';
import AOS from 'aos';
import PageHeader from '../components/PageHeader';

const Contact = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <>
            <PageHeader title="Contact Us" breadcrumb="Contact" />
            <section className="features-section" style={{ backgroundColor: 'var(--white)' }}>
                <div className="container">
                    <div className="features-content" style={{ gap: '60px' }}>
                        <div className="features-text" data-aos="fade-right" style={{ flex: '1 1 40%' }}>
                            <span className="section-subtitle">Get In Touch</span>
                            <h2 className="section-title" style={{ marginBottom: '30px' }}>We Are Here To Help You</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '16px', marginBottom: '40px' }}>Fill out the form below or use our contact details to reach our support and sales teams directly. We’re available 24/7 for you.</p>

                            <ul className="contact-info" style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                                    <div style={{ width: '60px', height: '60px', background: 'rgba(0, 123, 255, 0.1)', color: 'var(--primary-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                                        <i className="fas fa-map-marker-alt"></i>
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 8px', fontSize: '20px' }}>Head Office</h4>
                                        <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: '1.6' }}>No 6, Annai Sathya Street,<br />Suleeswaranpatti, Pollachi - 642006</p>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                                    <div style={{ width: '60px', height: '60px', background: 'rgba(0, 123, 255, 0.1)', color: 'var(--primary-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                                        <i className="fas fa-phone-alt"></i>
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 8px', fontSize: '20px' }}>Phone Number</h4>
                                        <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: '1.6' }}>8344442221</p>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
                                    <div style={{ width: '60px', height: '60px', background: 'rgba(0, 123, 255, 0.1)', color: 'var(--primary-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 8px', fontSize: '20px' }}>Email Address</h4>
                                        <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: '1.6' }}>info@nexvanttech.com</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="contact-form" data-aos="fade-left" style={{ flex: '1 1 60%', background: 'var(--bg-light)', padding: '50px', borderRadius: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                            <form>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                    <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '16px', border: '1px solid #e1e1e1', borderRadius: '8px', fontSize: '15px' }} />
                                    <input type="email" placeholder="Email Address" style={{ width: '100%', padding: '16px', border: '1px solid #e1e1e1', borderRadius: '8px', fontSize: '15px' }} />
                                </div>
                                <div style={{ marginBottom: '20px' }}>
                                    <input type="text" placeholder="Subject" style={{ width: '100%', padding: '16px', border: '1px solid #e1e1e1', borderRadius: '8px', fontSize: '15px' }} />
                                </div>
                                <div style={{ marginBottom: '30px' }}>
                                    <textarea placeholder="Your Message" rows={6} style={{ width: '100%', padding: '16px', border: '1px solid #e1e1e1', borderRadius: '8px', fontSize: '15px', resize: 'vertical' }}></textarea>
                                </div>
                                <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '18px', fontSize: '16px' }}>Send Message</button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
