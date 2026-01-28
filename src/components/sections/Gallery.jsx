import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import galleryDrink from '../../assets/images/gallery_drink.jpg';
import galleryInterior from '../../assets/images/gallery_interior.jpg';
import galleryChef from '../../assets/images/gallery_chef.jpg';
import galleryTable from '../../assets/images/gallery_table.jpg';
import galleryFood from '../../assets/images/gallery_food.jpg';
import galleryPlating from '../../assets/images/gallery_plating.jpg';
import './Gallery.css';

const GALLERY_IMAGES = [
    galleryDrink,
    galleryInterior,
    galleryChef,
    galleryTable,
    galleryFood,
    galleryPlating,
];

const Gallery = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-50%"]);

    return (
        <section id="gallery" className="gallery-section" ref={containerRef}>
            <div className="gallery-sticky-wrapper">
                <div className="gallery-header">
                    <span className="section-subtitle">Visual Journey</span>
                    <h2 className="section-title">Atmosphere</h2>
                </div>

                <div className="gallery-overflow">
                    <motion.div style={{ x }} className="gallery-track">
                        {GALLERY_IMAGES.map((src, index) => (
                            <div key={index} className="gallery-item">
                                <img src={src} alt={`Gallery ${index + 1}`} crossOrigin="anonymous" />
                            </div>
                        ))}
                        <div className="gallery-item text-card">
                            <h3>See More On Instagram</h3>
                            <a href="#">@LumiereDining</a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
