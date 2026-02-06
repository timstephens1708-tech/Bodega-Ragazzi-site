import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Info, CreditCard, Store } from 'lucide-react';

const Checkout = ({ isOpen, onClose, cartItems, onPlaceOrder }) => {
    const [step, setStep] = useState(1); // 1: Details, 2: Payment
    const [details, setDetails] = useState({ name: '', phone: '', time: 'z.s.m.', method: 'pickup' });
    const total = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

    const timeSlots = ['z.s.m.', '12:00-12:10', '12:10-12:20', '12:20-12:30', '12:30-12:40'];

    if (!isOpen) return null;

    return (
        <div style={checkoutWrapperStyle}>
            <div className="container" style={containerStyle}>
                <header style={headerStyle}>
                    <button onClick={onClose} style={backButtonStyle}><ChevronLeft size={24} /> TERUG</button>
                    <h2 className="bold-text">Checkout</h2>
                    <div></div>
                </header>

                <div style={layoutStyle}>
                    {/* Left: Forms */}
                    <div style={formSectionStyle}>
                        <div style={cardStyle}>
                            <h3 className="bold-text">1. Jouw Gegevens</h3>
                            <div style={inputGroup}>
                                <label>Naam</label>
                                <input
                                    type="text"
                                    value={details.name}
                                    onChange={e => setDetails({ ...details, name: e.target.value })}
                                    placeholder="Bijv. Jan Janssen"
                                    style={inputStyle}
                                />
                            </div>
                            <div style={inputGroup}>
                                <label>Telefoonnummer</label>
                                <input
                                    type="tel"
                                    value={details.phone}
                                    onChange={e => setDetails({ ...details, phone: e.target.value })}
                                    placeholder="06 12345678"
                                    style={inputStyle}
                                />
                            </div>
                        </div>

                        <div style={cardStyle}>
                            <h3 className="bold-text">2. Afhaaltijd</h3>
                            <div style={slotGrid}>
                                {timeSlots.map(slot => (
                                    <button
                                        key={slot}
                                        onClick={() => setDetails({ ...details, time: slot })}
                                        style={{
                                            ...slotButtonStyle,
                                            borderColor: details.time === slot ? 'var(--color-text)' : 'var(--color-border)',
                                            backgroundColor: details.time === slot ? 'var(--color-bg-alt)' : 'transparent',
                                        }}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={cardStyle}>
                            <h3 className="bold-text">3. Betaalmethode</h3>
                            <div style={methodGrid}>
                                <button
                                    style={{ ...methodButtonStyle, borderColor: details.method === 'online' ? 'var(--color-text)' : 'var(--color-border)' }}
                                    onClick={() => setDetails({ ...details, method: 'online' })}
                                >
                                    <CreditCard size={20} /> Online (iDEAL)
                                </button>
                                <button
                                    style={{ ...methodButtonStyle, borderColor: details.method === 'store' ? 'var(--color-text)' : 'var(--color-border)' }}
                                    onClick={() => setDetails({ ...details, method: 'store' })}
                                >
                                    <Store size={20} /> In de winkel
                                </button>
                            </div>
                        </div>

                        <button
                            style={submitButtonStyle}
                            onClick={() => onPlaceOrder({ ...details, items: cartItems, total })}
                            disabled={!details.name || !details.phone}
                        >
                            PLAATS BESTELLING — €{total.toFixed(2)}
                        </button>
                    </div>

                    {/* Right: Summary */}
                    <aside style={summarySectionStyle}>
                        <div style={{ ...cardStyle, position: 'sticky', top: '100px' }}>
                            <h3 className="bold-text">Overzicht</h3>
                            <div style={summaryItems}>
                                {cartItems.map((item, i) => (
                                    <div key={i} style={summaryItem}>
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>€{item.totalPrice.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={summaryFooter}>
                                <div style={summaryRow}>
                                    <span>Subtotaal</span>
                                    <span>€{total.toFixed(2)}</span>
                                </div>
                                <div style={summaryRow}>
                                    <span className="bold-text">TOTAAL</span>
                                    <span className="bold-text" style={{ fontSize: '1.25rem' }}>€{total.toFixed(2)}</span>
                                </div>
                            </div>
                            <div style={secureNote}>
                                <Info size={14} /> Beveiligde checkout
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

const checkoutWrapperStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'var(--color-bg)',
    zIndex: 2000,
    overflowY: 'auto',
};

const containerStyle = {
    paddingTop: 'var(--space-md)',
    paddingBottom: 'var(--space-xl)',
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 'var(--space-lg)',
};

const backButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '800',
    fontSize: '0.9rem',
};

const layoutStyle = {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: 'var(--space-lg)',
};

const formSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const summarySectionStyle = {};

const cardStyle = {
    backgroundColor: 'var(--color-bg-alt)',
    padding: 'var(--space-md)',
    borderRadius: '1.25rem',
    border: '1px solid var(--color-border)',
};

const inputGroup = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginTop: '1rem',
};

const inputStyle = {
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'white',
    fontSize: '1rem',
    fontFamily: 'inherit',
};

const slotGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: '0.5rem',
    marginTop: '1rem',
};

const slotButtonStyle = {
    padding: '1rem',
    border: '1.5px solid var(--color-border)',
    borderRadius: '0.5rem',
    fontWeight: '600',
    transition: 'var(--transition-smooth)',
};

const methodGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.5rem',
    marginTop: '1rem',
};

const methodButtonStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '1.5rem',
    border: '1.5px solid var(--color-border)',
    borderRadius: '1rem',
    fontWeight: '700',
    transition: 'var(--transition-smooth)',
};

const submitButtonStyle = {
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '1.5rem',
    borderRadius: '3rem',
    fontWeight: '800',
    fontSize: '1.25rem',
    marginTop: 'var(--space-md)',
    opacity: 1,
    cursor: 'pointer',
};

const summaryItems = {
    margin: '1rem 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
};

const summaryItem = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.95rem',
};

const summaryFooter = {
    borderTop: '1px solid var(--color-border)',
    paddingTop: '1rem',
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
};

const summaryRow = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
};

const secureNote = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    justifyContent: 'center',
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    marginTop: '1.5rem',
};

export default Checkout;
