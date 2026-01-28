import React from 'react';
import '../../pages/Contact.css'; // Reusing the same styles

const ContactSection = () => {
    return (
        <section className="contact-section-wrapper" style={{ backgroundColor: '#050505' }}>
            <div className="contact-header" style={{ padding: '4rem 0 2rem' }}>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '3rem', color: '#fff', textAlign: 'center' }}>Visit Us</h2>
            </div>

            <div className="contact-container" style={{ marginBottom: '4rem' }}>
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
        </section>
    );
};

export default ContactSection;
