import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import './Reservation.css';

const ReservationPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        requests: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Reservation requested for ${formData.name} on ${formData.date} at ${formData.time}`);
    };

    return (
        <div className="page-wrapper">
            <Navigation />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="reservation-page-content"
            >
                <div className="reservation-header">
                    <h1>Reserve Your Table</h1>
                    <p>Experience the unforgettable.</p>
                </div>

                <form className="reservation-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" required onChange={handleChange} />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Date</label>
                            <input type="date" name="date" required onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <input type="time" name="time" required onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Guests</label>
                            <select name="guests" onChange={handleChange} value={formData.guests}>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Phone</label>
                            <input type="tel" name="phone" required onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Special Requests</label>
                        <textarea name="requests" rows="4" onChange={handleChange}></textarea>
                    </div>

                    <button type="submit" className="submit-btn">Confirm Reservation</button>
                </form>
            </motion.div>
            <Footer />
        </div>
    );
};

export default ReservationPage;
