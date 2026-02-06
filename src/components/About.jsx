import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={aboutSectionStyle}>
            <div className="container" style={aboutContainerStyle}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={textContentStyle}
                >
                    <h2 style={sectionTitleStyle}>HET VERHAAL VAN <br /> BODEGA RAGAZZI</h2>
                    <p style={descriptionStyle}>
                        Wat begon als een gedeelde passie voor de Napolitaanse keuken, groeide uit tot de Bodega die je vandaag kent.
                        Wij geloven niet in compromissen. Geen 'standaard' broodjes, maar zorgvuldig samengestelde smaakexplosies op authentiek deeg.
                    </p>
                    <p style={descriptionStyle}>
                        Elke dag staan we op met één doel: de beste Bodega ervaring van de stad bieden.
                        Van onze Thomas Special tot de klassieke Tuna Melt — we gebruiken alleen ingrediënten waar we zelf 100% achter staan.
                    </p>
                    <div style={statGridStyle}>
                        <div style={statItemStyle}>
                            <span style={statNumberStyle}>100%</span>
                            <span style={statLabelStyle}>AMBACHTELIJK</span>
                        </div>
                        <div style={statItemStyle}>
                            <span style={statNumberStyle}>VERS</span>
                            <span style={statLabelStyle}>DEEG</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    style={imageWrapperStyle}
                >
                    <div style={imagePlaceholderStyle}>
                        {/* We could use an actual image here, for now a styled placeholder with an icon */}
                        <span style={{ fontSize: '10rem' }}>🇮🇹</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const aboutSectionStyle = {
    padding: 'var(--space-xl) 0',
    backgroundColor: 'var(--color-bg-alt)',
    borderTop: '1px solid var(--color-border)',
    borderBottom: '1px solid var(--color-border)',
};

const aboutContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: 'var(--space-lg)',
    alignItems: 'center',
};

const textContentStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const sectionTitleStyle = {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    lineHeight: '1',
};

const descriptionStyle = {
    fontSize: '1.2rem',
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
    maxWidth: '600px',
};

const statGridStyle = {
    display: 'flex',
    gap: 'var(--space-lg)',
    marginTop: 'var(--space-md)',
};

const statItemStyle = {
    display: 'flex',
    flexDirection: 'column',
};

const statNumberStyle = {
    fontSize: '2rem',
    fontWeight: '800',
    fontFamily: 'var(--font-serif)',
};

const statLabelStyle = {
    fontSize: '0.75rem',
    fontWeight: '800',
    opacity: 0.6,
};

const imageWrapperStyle = {
    width: '100%',
    height: '100%',
    minHeight: '400px',
};

const imagePlaceholderStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '2rem',
    backgroundColor: 'rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--color-border)',
};

export default About;
