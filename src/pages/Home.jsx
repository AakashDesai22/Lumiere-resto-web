import React from 'react';
import Navigation from '../components/layout/Navigation';
import Hero from '../components/sections/Hero';
import TodaysSpecial from '../components/sections/TodaysSpecial';
import Menu from '../components/sections/Menu';
import Gallery from '../components/sections/Gallery';
import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/layout/Footer';

const Home = () => {
    return (
        <div className="home-container">
            <Navigation />
            <main>
                <Hero />
                <TodaysSpecial />
                <Menu />
                <Gallery />
                <AboutSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
