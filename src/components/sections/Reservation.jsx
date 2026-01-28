import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../common/Button';
import './Reservation.css';

const STEPS = [
    { id: 1, title: 'Guest Count', subtitle: 'How many will be joining us?' },
    { id: 2, title: 'Date & Time', subtitle: 'Select your preferred moment.' },
    { id: 3, title: 'Details', subtitle: 'A few last details.' },
    { id: 4, title: 'Confirmation', subtitle: 'Your table awaits.' },
];

const Reservation = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        guests: 2,
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        notes: ''
    });

    const handleNext = () => {
        if (currentStep < STEPS.length) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    return (
        <section id="reservations" className="reservation-section">
            <div className="reservation-container">
                <div className="reservation-header">
                    <span className="section-subtitle">Reservations</span>
                    <h2 className="section-title">Secure Your Table</h2>
                </div>

                <div className="reservation-card">
                    <div className="steps-indicator">
                        {STEPS.map((step) => (
                            <div
                                key={step.id}
                                className={`step-dot ${currentStep >= step.id ? 'active' : ''}`}
                            />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            className="step-content"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            <span className="step-subtitle">{STEPS[currentStep - 1].subtitle}</span>
                            <h3 className="step-title">{STEPS[currentStep - 1].title}</h3>

                            {currentStep === 1 && (
                                <div className="guest-selector">
                                    <div className="guest-controls">
                                        <button onClick={() => setFormData(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}>-</button>
                                        <span>{formData.guests} Guests</span>
                                        <button onClick={() => setFormData(prev => ({ ...prev, guests: Math.min(12, prev.guests + 1) }))}>+</button>
                                    </div>
                                </div>
                            )}

                            {currentStep === 2 && (
                                <div className="datetime-selector">
                                    <input type="date" className="lumiere-input" onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                                    <div className="time-slots">
                                        {['18:00', '19:00', '20:00', '21:00'].map(time => (
                                            <button
                                                key={time}
                                                className={`time-slot ${formData.time === time ? 'selected' : ''}`}
                                                onClick={() => setFormData({ ...formData, time })}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {currentStep === 3 && (
                                <div className="details-form">
                                    <input type="text" placeholder="Full Name" className="lumiere-input" />
                                    <input type="email" placeholder="Email Address" className="lumiere-input" />
                                    <input type="tel" placeholder="Phone Number" className="lumiere-input" />
                                </div>
                            )}

                            {currentStep === 4 && (
                                <div className="confirmation-message">
                                    <p>Thank you. Your request involves manual confirmation by our concierge.</p>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>

                    <div className="step-actions">
                        {currentStep > 1 && currentStep < 4 && (
                            <button className="text-btn" onClick={handleBack}>Back</button>
                        )}
                        {currentStep < 4 ? (
                            <Button variant="primary" onClick={handleNext}>Next Step</Button>
                        ) : (
                            <Button variant="primary" href="/">Return Home</Button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reservation;
