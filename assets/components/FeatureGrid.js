import React from 'react';

const features = [
    {
        title: 'Responsive Design',
        description: 'Built with a mobile-first approach to ensure your application looks great on all devices, from phones to large desktops.',
        icon: '📱'
    },
    {
        title: 'Glassmorphism UI',
        description: 'Utilizing modern CSS techniques like backdrop filters for a premium, high-end feel that matches current design trends.',
        icon: '✨'
    },
    {
        title: 'Unified Backend',
        description: 'Leveraging Symfony 7 powerful routing, controllers, and twig templates to serve your modern JavaScript application.',
        icon: '⚡'
    }
];

const FeatureGrid = () => {
    return (
        <section className="features">
            <div className="container">
                <div className="grid">
                    {features.map((feature, index) => (
                        <div key={index} className="card glass">
                            <div className="icon-wrapper">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureGrid;
