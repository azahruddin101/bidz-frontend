import React from 'react';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import Stats from '../components/home/Stats';
import Pricing from '../components/home/Pricing';
import Process from '../components/home/Process';
import Contact from '../components/home/Contact';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <Services />
            <Stats />
            <Pricing />
            <Process />
            <Contact />
        </div>
    );
};

export default Home;
