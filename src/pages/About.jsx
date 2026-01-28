import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import './About.css';

const About = () => {
    return (
        <div className="page-wrapper">
            <Navigation />
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="about-content"
            >
                <section className="about-hero">
                    <div className="about-hero-text">
                        <h1>Our Legacy</h1>
                        <p>Crafting memories since 1998.</p>
                    </div>
                </section>

                <section className="about-story">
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
                        </div>
                        <div className="story-image">
                            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Chef plating" />
                        </div>
                    </div>
                </section>
            </motion.div>
            <Footer />
        </div>
    );
};

export default About;
