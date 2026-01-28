import React from 'react';
import { motion } from 'framer-motion';
import specialSeabass from '../../assets/images/special_seabass.jpg';
import './TodaysSpecial.css';

const TodaysSpecial = () => {
    return (
        <section className="special-section">
            <div className="special-container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="special-content"
                >
                    <span className="special-subtitle">Today's Special</span>
                    <h2 className="special-title">The Royal Sea Bass</h2>
                    <p className="special-description">
                        Pan-seared Chilean Sea Bass served atop a bed of saffron risotto,
                        drizzled with a lemon-butter caper sauce and garnished with crispy leeks.
                        A harmony of delicate flavors and textures available exclusively tonight.
                    </p>
                    <div className="special-price">
                        <span className="price-tag">$85</span>
                        <span className="availability">Limited Availability</span>
                    </div>
                </motion.div>
                <div className="special-image-wrapper">
                    <motion.img
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        src={specialSeabass}
                        alt="Royal Sea Bass"
                        className="special-image"
                    />
                </div>
            </div>
        </section>
    );
};

export default TodaysSpecial;
