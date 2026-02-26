import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import AOS from 'aos';
import PageHeader from '../components/PageHeader';

const formatTitle = (id: string | undefined): string => {
    if (!id) return "Cloud & Professional Services";
    return id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const Services = () => {
    const { id } = useParams();

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, [id]);

    return (
        <>
            <PageHeader title={formatTitle(id)} breadcrumb={`Services ${id ? `/ ${formatTitle(id)}` : ''}`} />
            <section className="services-section">
                <div className="container">
                    <div className="section-header" data-aos="fade-up">
                        <span className="section-subtitle">Our Capabilities</span>
                        <h2 className="section-title">End-to-End Enterprise Solutions</h2>
                    </div>

                    <div className="services-grid" style={{ marginBottom: '50px' }}>
                        <div className="service-card" data-aos="fade-up" data-aos-delay="100">
                            <div className="service-icon"><i className="fas fa-server"></i></div>
                            <h3>Public Cloud</h3>
                            <p>Scalable, cost-effective computing resources over the public internet, tailored for all agile workloads.</p>
                            <Link to="/contact" className="read-more">Deploy Now <i className="fas fa-arrow-right"></i></Link>
                        </div>

                        <div className="service-card" data-aos="fade-up" data-aos-delay="200">
                            <div className="service-icon"><i className="fas fa-lock"></i></div>
                            <h3>Private Cloud</h3>
                            <p>Dedicated enterprise-grade infrastructure offering maximum control, security, and performance isolation.</p>
                            <Link to="/contact" className="read-more">Deploy Now <i className="fas fa-arrow-right"></i></Link>
                        </div>

                        <div className="service-card" data-aos="fade-up" data-aos-delay="300">
                            <div className="service-icon"><i className="fas fa-network-wired"></i></div>
                            <h3>Hybrid Cloud</h3>
                            <p>The perfect blend of public and private cloud, delivering ultimate flexibility and optimized secure operations.</p>
                            <Link to="/contact" className="read-more">Deploy Now <i className="fas fa-arrow-right"></i></Link>
                        </div>

                        <div className="service-card" data-aos="fade-up" data-aos-delay="400">
                            <div className="service-icon"><i className="fas fa-shield-virus"></i></div>
                            <h3>Disaster Recovery</h3>
                            <p>Ensure business continuity with automated replication, rapid failover, and strict RPO/RTO strategies.</p>
                            <Link to="/contact" className="read-more">Learn Info <i className="fas fa-arrow-right"></i></Link>
                        </div>

                        <div className="service-card" data-aos="fade-up" data-aos-delay="500">
                            <div className="service-icon"><i className="fas fa-building"></i></div>
                            <h3>Colocation Services</h3>
                            <p>House your servers in our secure, world-class facilities with redundant power and high-speed bandwidth.</p>
                            <Link to="/contact" className="read-more">Learn Info <i className="fas fa-arrow-right"></i></Link>
                        </div>

                        <div className="service-card" data-aos="fade-up" data-aos-delay="600">
                            <div className="service-icon"><i className="fas fa-user-cog"></i></div>
                            <h3>Cloud Consulting</h3>
                            <p>Expert cloud migration, infrastructure audits, continuous monitoring and TCO cost-optimization services.</p>
                            <Link to="/contact" className="read-more">Learn Info <i className="fas fa-arrow-right"></i></Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;
