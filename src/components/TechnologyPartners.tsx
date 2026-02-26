import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const partners = [
    { id: 1, name: "VMware", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Vmware.svg/512px-Vmware.svg.png" },
    { id: 2, name: "AWS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/512px-Amazon_Web_Services_Logo.svg.png" },
    { id: 3, name: "Microsoft Azure", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Microsoft_Azure_Logo.svg/512px-Microsoft_Azure_Logo.svg.png" },
    { id: 4, name: "Cisco", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/512px-Cisco_logo_blue_2016.svg.png" },
    { id: 5, name: "Dell", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/512px-Dell_logo_2016.svg.png" },
    { id: 6, name: "Fortinet", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Fortinet_logo.svg/512px-Fortinet_logo.svg.png" },
];

const TechnologyPartners = () => {
    return (
        <section className="partners-section" style={{ padding: '80px 0', backgroundColor: 'var(--white)' }}>
            <div className="container">
                <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }} data-aos="fade-up">
                    <span className="section-subtitle">Our Network</span>
                    <h2 className="section-title">Technology Partners</h2>
                </div>
                <div data-aos="fade-up" data-aos-delay="200">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={50}
                        slidesPerView={2}
                        loop={true}
                        speed={1500}
                        autoplay={{
                            delay: 1500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: { slidesPerView: 3, spaceBetween: 40 },
                            768: { slidesPerView: 4, spaceBetween: 50 },
                            1024: { slidesPerView: 5, spaceBetween: 50 },
                        }}
                        style={{ padding: '20px 0' }}
                    >
                        {partners.map(partner => (
                            <SwiperSlide key={partner.id} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100px' }}>
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    style={{
                                        maxHeight: '55px',
                                        maxWidth: '140px',
                                        objectFit: 'contain',
                                        filter: 'grayscale(100%) opacity(60%)',
                                        transition: 'all 0.4s ease',
                                        cursor: 'pointer'
                                    }}
                                    onMouseOver={(e) => { e.currentTarget.style.filter = 'grayscale(0%) opacity(100%)'; e.currentTarget.style.transform = 'scale(1.05)' }}
                                    onMouseOut={(e) => { e.currentTarget.style.filter = 'grayscale(100%) opacity(60%)'; e.currentTarget.style.transform = 'scale(1)' }}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default TechnologyPartners;
