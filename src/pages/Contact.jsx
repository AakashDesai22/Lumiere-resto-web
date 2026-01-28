import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import './Contact.css';

const Contact = () => {
    return (
        <div className="page-wrapper">
            <Navigation />
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="contact-content"
            >
                <div className="contact-header">
                    <h1>Get in Touch</h1>
                </div>

                <div className="contact-container">
                    <div className="contact-info">
                        <h2>Location</h2>
                        <p>123 Luxury Avenue<br />New York, NY 10012</p>

                        <h2>Hours</h2>
                        <p>
                            Tue - Sun: 18:00 - 23:00<br />
                            Mon: Closed
                        </p>

                        <h2>Contact</h2>
                        <p>
                            +1 (555) 123-4567<br />
                            reservations@lumiere.com
                        </p>
                    </div>

                    <div className="contact-map">
                        {/* Placeholder for real map */}
                        <div className="map-placeholder">
                            <span>Map Integration</span>
                        </div>
                    </div>
                </div>
            </motion.div>
            <Footer />
        </div>
    );
};

export default Contact;
