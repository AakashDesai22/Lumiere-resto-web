import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, href }) => {
    const Component = href ? motion.a : motion.button;

    return (
        <Component
            className={`lumiere-btn ${variant}`}
            onClick={onClick}
            href={href}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            <span className="btn-content">{children}</span>
        </Component>
    );
};

export default Button;
