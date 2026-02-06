import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={heroStyle}>
            <div className="container" style={heroContainerStyle}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={textContentStyle}
                >
                    <h4 style={subtitleStyle}>Napolitan Dough.</h4>
                    <h1 style={titleStyle}>The Best Bodega <br /> In Town.</h1>
                    <p style={descriptionStyle}>
                        Bij Bodega Ragazzi maken we geen gewone broodjes. We creëren smaakmomenten.
                        Vers, gedurfd en met de perfecte kick. Vergeet saaie lunches.
                    </p>
                    <div style={ctaGroupStyle}>
                        <a href="#menu" style={primaryButtonStyle}>BESTEL NU</a>
                        <div style={infoStyle}>
                            <span className="bold-text">Open: Do t/m Zo 11:00 - 17:00</span>
                            <span style={dotStyle}>•</span>
                            <span className="bold-text">Volgende afhaaltijd: 11:15</span>
                        </div>
                    </div>
                </motion.div>

                <div style={marqueSectionStyle}>
                    <div style={marqueeWrapperStyle}>
                        <div style={marqueeContentStyle}>
                            BODEGA RAGAZZI • BODEGA RAGAZZI • BODEGA RAGAZZI • BODEGA RAGAZZI • BODEGA RAGAZZI •
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const heroStyle = {
    padding: 'var(--space-xl) 0 var(--space-lg)',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
};

const heroContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-lg)',
};

const textContentStyle = {
    maxWidth: '800px',
    transform: 'translateX(-75px)', /* Shifted 2cm to the left */
};

const subtitleStyle = {
    fontSize: '1.25rem',
    color: 'var(--color-text-muted)',
    marginBottom: 'var(--space-sm)',
};

const titleStyle = {
    fontSize: 'clamp(3rem, 10vw, 6rem)',
    lineHeight: '0.9',
    marginBottom: 'var(--space-md)',
};

const descriptionStyle = {
    fontSize: '1.25rem',
    maxWidth: '500px',
    marginBottom: 'var(--space-lg)',
    color: 'var(--color-text-muted)',
};

const ctaGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const primaryButtonStyle = {
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '1.5rem 3rem',
    fontSize: '1.25rem',
    fontWeight: '800',
    borderRadius: '4rem',
    width: 'fit-content',
    transition: 'var(--transition-smooth)',
};

const infoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    fontSize: '0.9rem',
};

const dotStyle = {
    opacity: 0.3,
};

const marqueSectionStyle = {
    marginTop: 'var(--space-xl)',
    borderTop: '1px solid var(--color-border)',
    borderBottom: '1px solid var(--color-border)',
    padding: '1.5rem 0',
    width: '100vw',
    marginLeft: 'calc(-1 * var(--space-md))',
    backgroundColor: 'var(--color-bg-alt)',
};

const marqueeWrapperStyle = {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
};

const marqueeContentStyle = {
    display: 'inline-block',
    fontSize: '2rem',
    fontWeight: '800',
    fontFamily: 'var(--font-serif)',
    animation: 'marquee 20s linear infinite',
};

// Add raw CSS for the animation to global.css or a separate file
// For now, I'll add a style tag or just know I need to add it to global.css

export default Hero;
