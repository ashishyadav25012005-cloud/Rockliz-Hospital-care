import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './app.css';

const navigation = [
    { label: 'Home', path: '/home' },
    { label: 'Services', path: '/services' },
    { label: 'Doctors', path: '/doctors' },
    { label: 'Packages', path: '/packages' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
];

const services = [
    { icon: 'bi-heart-pulse', title: 'Cardiology', text: 'Heart health checkups and cardiac care from a team that puts your wellbeing first.' },
    { icon: 'bi-activity', title: 'Diagnostics', text: 'Diagnostic and laboratory services to help you make informed healthcare decisions.' },
    { icon: 'bi-capsule', title: 'Pharmacy', text: 'Convenient access to prescribed medicines and friendly support when you need it.' },
    { icon: 'bi-person-wheelchair', title: 'Emergency Care', text: 'Patient support and emergency assistance when every moment matters.' },
    { icon: 'bi-clipboard2-pulse', title: 'Health Checkup', text: 'Routine health screening options designed to help you stay on top of your health.' },
    { icon: 'bi-hospital', title: 'General Medicine', text: 'General consultations and thoughtful medical care for you and your family.' }
];

const doctors = [
    { name: 'Dr. Narendra Rai', specialty: 'Pediatrics', experience: '14+ Years Experience', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80' },
    { name: 'Dr. Utkarsh Singh', specialty: 'Dentistry', experience: '7+ Years Experience', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80' },
    { name: 'Dr. Archit Dhawan', specialty: 'General Medicine', experience: '5+ Years Experience', image: 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=700&q=80' }
];

const packages = [
    { name: 'Basic Health Package', price: '₹ 2,500', items: ['Basic blood tests', 'General health consultation'], image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80' },
    { name: 'Complete Health Package', price: '₹ 3,500', items: ['Blood and urine tests', 'Health consultation'], image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80' },
    { name: 'Premium Health Package', price: '₹ 7,200', items: ['Selected diagnostic tests', 'Doctor consultation'], image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80' }
];

const heroSlides = [
    {
        video: 'videos/hospital.mp4',
        eyebrow: 'WELCOME TO ROCKLIZ',
        firstLine: 'Advanced Healthcare',
        secondLine: 'With Human Touch',
        text: 'Your health is our priority. We care for you and your family with modern facilities and patient-focused healthcare.',
        action: 'Explore Services',
        path: '/services'
    },
    {
        video: 'videos/hospital2.mp4',
        eyebrow: 'QUALITY HEALTHCARE',
        firstLine: 'Care That Makes',
        secondLine: 'You Feel Better',
        text: 'Modern facilities and patient-focused healthcare services for you and your family.',
        action: 'Meet Our Doctors',
        path: '/doctors'
    },
    {
        video: 'videos/hospital3.mp4',
        eyebrow: 'YOUR HEALTH MATTERS',
        firstLine: 'Better Care For',
        secondLine: 'A Better Tomorrow',
        text: 'Making healthcare easier, safer and more accessible.',
        action: 'View Packages',
        path: '/packages'
    }
];

function PageHeading({ eyebrow, title, text, level = 'h1' }) {
    const Heading = level;

    return (
        <div className="page-heading">
            <span className="eyebrow">{eyebrow}</span>
            <Heading>{title}</Heading>
            {text && <p>{text}</p>}
        </div>
    );
}

function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const username = window.ROCKLIZ_USER;

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link className="brand" to="/home" onClick={() => setMenuOpen(false)}>
                    <i className="bi bi-heart-pulse-fill" aria-hidden="true"></i>
                    <span>Rockliz <strong>Hospital Care</strong></span>
                </Link>
                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true"></i>
                </button>
                <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    {username ? (
                        <div className="account-actions">
                            <a className="login-button" href="logout.php">Logout</a>
                        </div>
                    ) : (
                        <a className="login-button" href="login.php">Login</a>
                    )}
                </nav>
            </div>
        </header>
    );
}

function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="footer-grid">
                <div className="footer-about">
                    <Link className="footer-brand" to="/home"><i className="bi bi-heart-pulse-fill" aria-hidden="true"></i> Rockliz Hospital Care</Link>
                    <p>Your health is our priority. We aim to provide a comfortable and patient-friendly healthcare experience.</p>
                </div>
                <div>
                    <h2>Quick Links</h2>
                    {navigation.slice(0, 5).map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}
                </div>
                <div>
                    <h2>Our Services</h2>
                    <Link to="/services">Cardiology</Link>
                    <Link to="/services">Diagnostics</Link>
                    <Link to="/services">Pharmacy</Link>
                    <Link to="/packages">Health Packages</Link>
                </div>
                <div>
                    <h2>Contact Information</h2>
                    <p><i className="bi bi-geo-alt-fill" aria-hidden="true"></i> Prayagraj, Uttar Pradesh, India</p>
                    <a href="tel:+919876543210"><i className="bi bi-telephone-fill" aria-hidden="true"></i> +91 98765 43210</a>
                    <a href="mailto:info@rocklizmedicalcare.com"><i className="bi bi-envelope-fill" aria-hidden="true"></i> info@rocklizmedicalcare.com</a>
                    <p><i className="bi bi-clock-fill" aria-hidden="true"></i> Monday - Saturday: 9 AM - 8 PM</p>
                </div>
            </div>
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Rockliz Hospital Care. All Rights Reserved.</span>
                <span>Designed with <i className="bi bi-heart-fill" aria-label="love"></i> for better care.</span>
            </div>
        </footer>
    );
}

function CallToAction({ title = 'Your Health Deserves The Best Care', text = 'Contact our team for information and assistance.' }) {
    return (
        <section className="cta-panel">
            <div>
                <span className="eyebrow">WE ARE HERE TO HELP</span>
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
            <a className="button button-light" href="tel:+919876543210"><i className="bi bi-telephone-fill" aria-hidden="true"></i> Call Now</a>
        </section>
    );
}

function HomePage() {
    const [activeSlide, setActiveSlide] = useState(0);
    const slide = heroSlides[activeSlide];

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % heroSlides.length);
        }, 6000);

        return () => window.clearInterval(timer);
    }, []);

    const showSlide = (index) => {
        setActiveSlide((index + heroSlides.length) % heroSlides.length);
    };

    return (
        <>
            <section className="hero">
                <video key={slide.video} className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
                    <source src={slide.video} type="video/mp4" />
                </video>
                <div className="hero-shade"></div>
                <div className="hero-content" aria-live="polite">
                    <span className="eyebrow">{slide.eyebrow}</span>
                    <h1>{slide.firstLine}<br />{slide.secondLine}</h1>
                    <p>{slide.text}</p>
                    <div className="button-row">
                        <Link className="button button-primary" to={slide.path}>{slide.action} <i className="bi bi-arrow-right" aria-hidden="true"></i></Link>
                        <Link className="button button-outline" to="/contact">Contact Us</Link>
                    </div>
                </div>
                <div className="hero-note"><i className="bi bi-shield-check" aria-hidden="true"></i><span>Care you can trust, every day</span></div>
                <div className="hero-arrows" aria-label="Hero video controls">
                    <button type="button" className="hero-arrow" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>
                        <i className="bi bi-chevron-left" aria-hidden="true"></i>
                    </button>
                    <button type="button" className="hero-arrow" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>
                        <i className="bi bi-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
                <div className="hero-indicators" aria-label="Hero video slides">
                    {heroSlides.map((item, index) => (
                        <button
                            key={item.video}
                            type="button"
                            className={`hero-indicator${index === activeSlide ? ' active' : ''}`}
                            aria-label={`Show slide ${index + 1}`}
                            aria-current={index === activeSlide ? 'true' : undefined}
                            onClick={() => showSlide(index)}
                        />
                    ))}
                </div>
            </section>

            <section className="highlights content-width" aria-label="Hospital information">
                <article><i className="bi bi-clock-history" aria-hidden="true"></i><div><h2>Open Hours</h2><p>Mon - Sat: 9 AM - 8 PM</p></div></article>
                <article><i className="bi bi-telephone" aria-hidden="true"></i><div><h2>Call Us</h2><a href="tel:+919876543210">+91 98765 43210</a></div></article>
                <article><i className="bi bi-geo-alt" aria-hidden="true"></i><div><h2>Our Location</h2><p>Prayagraj, Uttar Pradesh</p></div></article>
            </section>

            <section className="section content-width">
                <PageHeading level="h2" eyebrow="OUR SERVICES" title="Healthcare Services For Everyone" text="Quality and patient-friendly healthcare services for you and your family." />
                <div className="card-grid">
                    {services.slice(0, 3).map((service) => <ServiceCard key={service.title} service={service} />)}
                </div>
                <div className="center-action"><Link className="text-link" to="/services">View all services <i className="bi bi-arrow-right" aria-hidden="true"></i></Link></div>
            </section>

            <section className="intro-band">
                <div className="content-width intro-content">
                    <div className="intro-image" role="img" aria-label="Hospital care team"></div>
                    <div>
                        <span className="eyebrow">ABOUT ROCKLIZ</span>
                        <h2>Here for your health and wellbeing</h2>
                        <p>Rockliz Hospital Care aims to provide a comfortable and patient-friendly healthcare experience, supported by modern facilities and a friendly team.</p>
                        <Link className="text-link" to="/about">Learn more about us <i className="bi bi-arrow-right" aria-hidden="true"></i></Link>
                    </div>
                </div>
            </section>

            <section className="section content-width">
                <PageHeading level="h2" eyebrow="DOCTORS" title="Meet Our Medical Professionals" text="Healthcare professionals who support your wellbeing." />
                <div className="card-grid">
                    {doctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}
                </div>
                <div className="center-action"><Link className="text-link" to="/doctors">Meet our doctors <i className="bi bi-arrow-right" aria-hidden="true"></i></Link></div>
            </section>
            <div className="content-width section-cta"><CallToAction /></div>
        </>
    );
}

function ServiceCard({ service }) {
    return (
        <article className="service-card">
            <div className="card-icon"><i className={`bi ${service.icon}`} aria-hidden="true"></i></div>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <Link className="text-link" to="/contact">Know more <i className="bi bi-arrow-right" aria-hidden="true"></i></Link>
        </article>
    );
}

function ServicesPage() {
    return (
        <div className="page content-width">
            <PageHeading eyebrow="OUR SERVICES" title="Healthcare Services For Everyone" text="Explore our patient-friendly services and get in touch with our team to learn more." />
            <div className="card-grid">
                {services.map((service) => <ServiceCard key={service.title} service={service} />)}
            </div>
            <section className="feature-strip">
                <i className="bi bi-heart-pulse-fill" aria-hidden="true"></i>
                <div><h2>Care focused on you</h2><p>Our team is here to help you find the right care and answer your questions.</p></div>
                <Link className="button button-primary" to="/contact">Contact our team</Link>
            </section>
        </div>
    );
}

function DoctorCard({ doctor }) {
    return (
        <article className="doctor-card">
            <img src={doctor.image} alt={doctor.name} loading="lazy" />
            <div className="doctor-info">
                <span className="eyebrow">MEDICAL PROFESSIONAL</span>
                <h2>{doctor.name}</h2>
                <p>{doctor.specialty}</p>
                <span className="experience"><i className="bi bi-award" aria-hidden="true"></i> {doctor.experience}</span>
                <Link className="button button-primary" to="/contact">Book appointment</Link>
            </div>
        </article>
    );
}

function DoctorsPage() {
    return (
        <div className="page content-width">
            <PageHeading eyebrow="OUR DOCTORS" title="Meet Our Medical Professionals" text="Get to know the healthcare professionals who support your wellbeing." />
            <div className="card-grid">
                {doctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}
            </div>
            <div className="notice"><i className="bi bi-info-circle" aria-hidden="true"></i> Please contact the hospital to confirm doctor availability and appointment timings.</div>
        </div>
    );
}

function PackageCard({ item }) {
    return (
        <article className="package-card">
            <img src={item.image} alt="" loading="lazy" />
            <div className="package-info">
                <span className="eyebrow">HEALTH CHECKUP</span>
                <h2>{item.name}</h2>
                <p className="package-price">{item.price}</p>
                <ul>{item.items.map((feature) => <li key={feature}><i className="bi bi-check-circle-fill" aria-hidden="true"></i>{feature}</li>)}</ul>
                <Link className="button button-primary" to="/contact">Ask about this package</Link>
            </div>
        </article>
    );
}

function PackagesPage() {
    return (
        <div className="page content-width">
            <PageHeading eyebrow="HEALTH PACKAGES" title="Choose Your Health Checkup" text="Explore our sample health checkup packages. Contact us to confirm current availability and pricing." />
            <div className="card-grid package-grid">
                {packages.map((item) => <PackageCard key={item.name} item={item} />)}
            </div>
            <p className="disclaimer">Prices and inclusions shown are samples. Please contact the hospital to confirm actual availability and price.</p>
        </div>
    );
}

function AboutPage() {
    const values = [
        ['bi-heart-pulse', 'Patient-focused care', 'We aim to make every patient feel comfortable and supported.'],
        ['bi-hospital', 'Modern facilities', 'A clean and comfortable healthcare environment for our community.'],
        ['bi-people', 'Friendly support team', 'Clear communication and patient-friendly assistance at every step.']
    ];

    return (
        <div className="page content-width">
            <PageHeading eyebrow="ABOUT ROCKLIZ" title="Here for your health and wellbeing" text="We aim to make quality healthcare feel more comfortable, accessible, and personal." />
            <section className="about-feature">
                <div className="about-photo" role="img" aria-label="A welcoming hospital environment"></div>
                <div className="about-copy">
                    <span className="eyebrow">OUR COMMITMENT</span>
                    <h2>Care that puts people first</h2>
                    <p>Rockliz Hospital Care aims to provide a comfortable and patient-friendly healthcare experience. We bring together a supportive team, modern facilities, and a focus on your wellbeing.</p>
                    <p>Whether you are visiting for a routine checkup or need help finding the right service, our team is here to guide you.</p>
                    <Link className="button button-primary" to="/contact">Talk to our team</Link>
                </div>
            </section>
            <div className="values-grid">
                {values.map(([icon, title, text]) => <article className="value-card" key={title}><i className={`bi ${icon}`} aria-hidden="true"></i><h2>{title}</h2><p>{text}</p></article>)}
            </div>
            <section className="experience-panel">
                <strong>24/7</strong><span>Patient support<br />when you need it</span>
            </section>
        </div>
    );
}

function ContactPage() {
    return (
        <div className="page content-width">
            <PageHeading eyebrow="CONTACT US" title="We're here to help" text="Reach out to our team for information, appointments, or help choosing a service." />
            <div className="contact-grid">
                <article className="contact-card"><i className="bi bi-telephone-fill" aria-hidden="true"></i><h2>Call our team</h2><p>Speak with us for assistance and appointment information.</p><a className="text-link" href="tel:+919876543210">+91 98765 43210</a></article>
                <article className="contact-card"><i className="bi bi-envelope-fill" aria-hidden="true"></i><h2>Email us</h2><p>Send your questions and our team will be glad to help.</p><a className="text-link" href="mailto:info@rocklizmedicalcare.com">info@rocklizmedicalcare.com</a></article>
                <article className="contact-card"><i className="bi bi-geo-alt-fill" aria-hidden="true"></i><h2>Visit us</h2><p>Prayagraj, Uttar Pradesh, India</p><span className="text-muted">Monday - Saturday: 9 AM - 8 PM</span></article>
            </div>
            <div className="map-frame">
                <iframe src="https://www.google.com/maps?output=embed" title="Map showing Prayagraj" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
            </div>
            <CallToAction title="Need help choosing a service?" text="Call our team and we will be happy to point you in the right direction." />
        </div>
    );
}

function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 300);
        window.addEventListener('scroll', updateVisibility, { passive: true });
        updateVisibility();
        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    if (!visible) return null;
    return <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><i className="bi bi-arrow-up" aria-hidden="true"></i></button>;
}

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        const pageName = navigation.find((item) => item.path === pathname)?.label ?? 'Home';
        document.title = `${pageName} | Rockliz Hospital Care`;
    }, [pathname]);

    return null;
}

function App() {
    return (
        <HashRouter>
            <ScrollToTop />
            <SiteHeader />
            <main>
                <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/doctors" element={<DoctorsPage />} />
                    <Route path="/packages" element={<PackagesPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<Navigate to="/home" replace />} />
                </Routes>
            </main>
            <SiteFooter />
            <a className="whatsapp-float" href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><i className="bi bi-whatsapp" aria-hidden="true"></i></a>
            <BackToTop />
        </HashRouter>
    );
}

createRoot(document.getElementById('root')).render(<App />);
