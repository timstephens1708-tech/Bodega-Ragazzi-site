import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const TikTokIcon = ({ size = 20 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.73 8.73 0 0 1-1.89-1.42l-.01 7.14c0 .59-.04 1.19-.17 1.77-.44 2.19-2.01 4.23-4.12 4.97-2.12.8-4.6.55-6.48-.92a7.39 7.39 0 0 1-2.58-4.66c-.19-1.92.42-3.93 1.7-5.38C6.18 8.94 8.01 8.04 10 7.93v4.03c-1.3.17-2.5 1.05-2.9 2.29-.46 1.4-.04 3.07 1.04 4.09.91.81 2.22 1.04 3.39.75 1.13-.26 2.12-1.12 2.44-2.23.1-.42.12-.86.12-1.29V.02h-.57z" />
    </svg>
);

const Contact = () => {
    return (
        <section id="contact" style={contactSectionStyle}>
            <div className="container" style={contactContainerStyle}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={infoSectionStyle}
                >
                    <h2 style={sectionTitleStyle}>CONTACT</h2>
                    <p style={subtitleStyle}>Heb je een vraag of wil je gewoon even hoi zeggen? We horen het graag.</p>

                    <div style={contactDetailsStyle}>
                        <div style={detailItemStyle}>
                            <MapPin size={24} />
                            <div>
                                <span className="bold-text" style={{ display: 'block' }}>ADRES</span>
                                <p>Nieuwlandstraat 59</p>
                            </div>
                        </div>
                        <div style={detailItemStyle}>
                            <Phone size={24} />
                            <div>
                                <span className="bold-text" style={{ display: 'block' }}>TELEFOON</span>
                                <p>020 123 4567</p>
                            </div>
                        </div>
                        <div style={detailItemStyle}>
                            <Mail size={24} />
                            <div>
                                <span className="bold-text" style={{ display: 'block' }}>EMAIL</span>
                                <p>ciao@bodegaragazzi.nl</p>
                            </div>
                        </div>
                    </div>

                    <div style={socialsBlockStyle}>
                        <h4 className="bold-text">VOLG ONS</h4>
                        <div style={socialsIconsStyle}>
                            <a href="https://www.instagram.com/pizza__ragazzi/" target="_blank" rel="noreferrer" style={socialIconStyle}>
                                <Instagram size={24} />
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noreferrer" style={socialIconStyle}>
                                <TikTokIcon size={24} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={formCardStyle}
                >
                    <form style={formStyle} onSubmit={e => e.preventDefault()}>
                        <div style={inputGroupStyle}>
                            <label className="bold-text">Naam</label>
                            <input type="text" placeholder="Jouw naam" style={inputStyle} />
                        </div>
                        <div style={inputGroupStyle}>
                            <label className="bold-text">Email</label>
                            <input type="email" placeholder="Jouw email" style={inputStyle} />
                        </div>
                        <div style={inputGroupStyle}>
                            <label className="bold-text">Bericht</label>
                            <textarea placeholder="Hoe kunnen we je helpen?" style={textareaStyle}></textarea>
                        </div>
                        <button type="submit" style={submitButtonStyle}>VERSTUUR BERICHT</button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

const contactSectionStyle = {
    padding: 'var(--space-xl) 0',
    backgroundColor: 'var(--color-bg)',
};

const contactContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: 'var(--space-lg)',
    alignItems: 'start',
};

const infoSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const sectionTitleStyle = {
    fontSize: '4rem',
    marginBottom: '0',
};

const subtitleStyle = {
    fontSize: '1.25rem',
    color: 'var(--color-text-muted)',
    maxWidth: '450px',
};

const contactDetailsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
    marginTop: 'var(--space-sm)',
};

const detailItemStyle = {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
};

const socialsBlockStyle = {
    marginTop: 'var(--space-md)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
};

const socialsIconsStyle = {
    display: 'flex',
    gap: '1.5rem',
};

const socialIconStyle = {
    color: 'white',
    opacity: 0.8,
    transition: 'var(--transition-smooth)',
};

const formCardStyle = {
    backgroundColor: 'var(--color-bg-alt)',
    padding: 'var(--space-lg)',
    borderRadius: '2rem',
    border: '1px solid var(--color-border)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
};

const inputStyle = {
    width: '100%',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'white',
    fontSize: '1rem',
    fontFamily: 'inherit',
};

const textareaStyle = {
    ...inputStyle,
    minHeight: '150px',
    resize: 'none',
};

const submitButtonStyle = {
    backgroundColor: 'white',
    color: 'var(--color-bg)',
    padding: '1.25rem',
    borderRadius: '3rem',
    fontWeight: '800',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    marginTop: 'var(--space-sm)',
    transition: 'var(--transition-smooth)',
};

export default Contact;
