import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../../pages/About.css'; // Reusing the same styles

const AboutSection = () => {
    return (
        <section className="about-section-wrapper">
            <div className="about-hero" style={{ height: '50vh' }}> {/* Slightly shorter for home page */}
                <div className="about-hero-text">
                    <h2>Our Legacy</h2>
                    <p>Crafting memories since 1998.</p>
                </div>
            </div>

            <div className="about-story" style={{ padding: '4rem 5%' }}>
                <div className="story-container">
                    <div className="story-text">
                        <h2>The Philosophy</h2>
                        <p>
                            At Lumiere, we believe dining is an art form. Our philosophy is rooted in the
                            relentless pursuit of perfection, sourcing the finest ingredients from around
                            the globe and transforming them into edible masterpieces.
                        </p>
                        <p>
                            Every dish tells a story of tradition, innovation, and passion. We invite you
                            to join us on a culinary journey that transcends the ordinary.
                        </p>
                        <Link to="/about" className="text-accent" style={{ textDecoration: 'none', borderBottom: '1px solid #d4af37' }}>Read Our Full Story</Link>
                    </div>
                    <div className="story-image">
                        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Chef plating" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
