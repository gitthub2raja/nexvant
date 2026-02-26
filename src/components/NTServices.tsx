import './nt-services.css';

const servicesOptions = [
    {
        title: "Hardware Support",
        desc: "Comprehensive solutions for all your hardware needs. Resolving hardware-related problems, optimizing device functionality, and upgrading equipment.",
        iconUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Remote Support",
        desc: "Instant remote assistance for troubleshooting and repairs. A service that allows support technicians to remotely access and control a user’s computer or device.",
        iconUrl: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Server Operations",
        desc: "Reliable server management and 24/7 monitoring. The activities involved in managing and administering servers, ensuring they are running efficiently and securely.",
        iconUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Network Operations",
        desc: "Optimize your infrastructure with our network experts. Ensuring network availability, performance, and security, including troubleshooting.",
        iconUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Full Stack Development",
        desc: "Custom web and mobile solutions for your business. The development of a complete web application, from the user-facing front-end to the server-side back-end.",
        iconUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Security Operations",
        desc: "Elite cybersecurity to protect your valuable data. The management and execution of security measures, including threat hunting and incident response.",
        iconUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400"
    }
];

const NTServices = () => {
    return (
        <section className="services-section" style={{ backgroundColor: '#f8f9fa', padding: '100px 0' }}>
            <div className="container">
                <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-up">
                    <span className="section-subtitle">Our Services</span>
                    <h2 className="section-title">What We Offer</h2>
                </div>

                <div className="nt-services-grid">
                    {servicesOptions.map((service, index) => (
                        <div
                            className="nt-card"
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="nt-card-icon-container">
                                <img src={service.iconUrl} alt={service.title} />
                            </div>

                            <div className="nt-card-text-wrapper">
                                <h3 className="nt-card-title">{service.title}</h3>
                                <p className="nt-card-desc">{service.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NTServices;
