import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
// import Button from '../common/Button'; // Removed custom button to use direct links with classes
import heroImage from '../../assets/images/gallery_drink.jpg'; // Reusing high quality atmospheric image
import './Hero.css';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="hero-section">
            <motion.div
                className="hero-background"
                style={{ y, scale: 1.1 }} // subtle parallax + scale
                initial={{ scale: 1.2 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 10, ease: "easeOut" }}
            >
                <div className="hero-overlay" />
                {/* Placeholder for high-end cinematic image */}
                <img
                    src={heroImage}
                    alt="Luxury Dining Atmosphere"
                    className="hero-image"
                />
            </motion.div>

            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                >
                    <span className="hero-subtitle">Taste the Extraordinary</span>
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                >
                    Culinary <br /> <span className="text-accent">Masterpiece</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
                >
                    <p className="hero-description">
                        Experience a symphony of flavors in an atmosphere of <br /> unmatched elegance and exclusivity.
                    </p>

                    <div className="hero-actions">
                        <Link to="/reservation" className="btn-primary">Reserve Table</Link>
                        <a href="#menu" className="btn-secondary">View Menu</a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                style={{ opacity }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
            >
                <span>Explore</span>
                <div className="line"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
