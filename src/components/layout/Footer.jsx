import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section" id="contact">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <h2>LUMIERE</h2>
                        </div>
                        <p className="brand-tagline">Elevating dining to an art form.</p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links-grid">
                        <div className="link-group">
                            <h4>Explore</h4>
                            <Link to="/">Home</Link>
                            <Link to="/#menu">Menu</Link>
                            <Link to="/about">Our Story</Link>
                            <Link to="/contact">Contact</Link>
                        </div>

                        <div className="link-group">
                            <h4>Visit</h4>
                            <p>123 Luxury Avenue</p>
                            <p>New York, NY 10012</p>
                            <p className="contact-highlight">+1 (555) 123-4567</p>
                        </div>

                        <div className="link-group">
                            <h4>Hours</h4>
                            <p>Tue - Sun: 18:00 - 23:00</p>
                            <p>Mon: Closed</p>
                            <Link to="/reservation" className="footer-btn">Book a Table</Link>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Lumiere Dining. All rights reserved.</p>
                    <div className="legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
