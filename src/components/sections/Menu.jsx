import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menu';
import './Menu.css';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);

    const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className="menu-section">
            <div className="menu-container">
                <motion.div
                    className="menu-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="section-subtitle">Culinary Excellence</span>
                    <h2 className="section-title">Our Menu</h2>
                </motion.div>

                <div className="category-tabs">
                    {MENU_CATEGORIES.map((category) => (
                        <button
                            key={category}
                            className={`category-tab ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                            {activeCategory === category && (
                                <motion.div
                                    className="tab-indicator"
                                    layoutId="activeTab"
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                <motion.div
                    className="menu-grid"
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                className="menu-card"
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="card-image-wrapper">
                                    <img src={item.image} alt={item.title} className="card-image" />
                                    <div className="card-overlay"></div>
                                </div>
                                <div className="card-content">
                                    <div className="card-header">
                                        <h3 className="dish-title">{item.title}</h3>
                                        <span className="dish-price">{item.price}</span>
                                    </div>
                                    <p className="dish-description">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Menu;
