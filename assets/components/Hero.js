import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container">
                <h1>Symfony & React <br /> <span style={{ color: 'var(--primary)' }}>Perfect Harmony</span></h1>
                <p>Experience the power of a robust PHP backend with the speed and flexibility of a modern React frontend in a single, unified development environment.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <a href="#" className="btn btn-primary">Get Started</a>
                    <a href="#" className="btn glass" style={{ color: 'white' }}>Github</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
