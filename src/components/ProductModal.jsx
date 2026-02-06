import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';

const ProductModal = ({ product, onClose, onAddToCart }) => {
    if (!product) return null;

    const [quantity, setQuantity] = useState(1);
    const [selectedBread, setSelectedBread] = useState('Pistolet');
    const [extras, setExtras] = useState([]);

    const breadOptions = ['Pistolet', 'Bruin', 'Italiaanse Bol', 'Baguette (+€1.00)'];
    const extraOptions = [
        { name: 'Extra Saus', price: 0.50 },
        { name: 'Extra Kaas', price: 1.00 },
        { name: 'Pikante Kimchi', price: 1.50 },
        { name: 'Avocado', price: 2.00 },
    ];

    const handleToggleExtra = (extra) => {
        if (extras.includes(extra.name)) {
            setExtras(extras.filter(e => e !== extra.name));
        } else {
            setExtras([...extras, extra.name]);
        }
    };

    const totalPrice = (product.price + (selectedBread.includes('+€1.00') ? 1 : 0) +
        extras.reduce((acc, name) => acc + (extraOptions.find(o => o.name === name)?.price || 0), 0)) * quantity;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={overlayStyle}
                onClick={onClose}
            >
                <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    style={modalStyle}
                    onClick={e => e.stopPropagation()}
                >
                    <button style={closeButtonStyle} onClick={onClose}><X size={24} /></button>

                    <div style={contentLayout}>
                        <div style={imageSection}>{product.image}</div>

                        <div style={detailsSection}>
                            <h2 style={titleStyle}>{product.name}</h2>
                            <p style={descriptionStyle}>Klassiek broodje met onze speciale huisgemaakte saus en de meest verse ingrediënten.</p>

                            <div style={optionGroup}>
                                <h4 className="bold-text">Kies je brood</h4>
                                <div style={breadGrid}>
                                    {breadOptions.map(b => (
                                        <button
                                            key={b}
                                            onClick={() => setSelectedBread(b)}
                                            style={{
                                                ...optionButtonStyle,
                                                borderColor: selectedBread === b ? 'var(--color-text)' : 'var(--color-border)',
                                                backgroundColor: selectedBread === b ? 'var(--color-bg-alt)' : 'transparent',
                                            }}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={optionGroup}>
                                <h4 className="bold-text">Extra's</h4>
                                <div style={extrasList}>
                                    {extraOptions.map(extra => (
                                        <label key={extra.name} style={extraItemStyle}>
                                            <span>{extra.name} (+€{extra.price.toFixed(2)})</span>
                                            <input
                                                type="checkbox"
                                                checked={extras.includes(extra.name)}
                                                onChange={() => handleToggleExtra(extra)}
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div style={optionGroup}>
                                <h4 className="bold-text">Opmerkingen</h4>
                                <textarea style={textareaStyle} placeholder="Bijv. Geen ui, extra saus apart..."></textarea>
                            </div>

                            <div style={footerStyle}>
                                <div style={quantityStyle}>
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={20} /></button>
                                    <span className="bold-text" style={{ fontSize: '1.2rem' }}>{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)}><Plus size={20} /></button>
                                </div>
                                <button
                                    style={submitButtonStyle}
                                    onClick={() => onAddToCart({ ...product, quantity, selectedBread, extras, totalPrice })}
                                >
                                    VOEG TOE — €{totalPrice.toFixed(2)}
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 1000,
};

const modalStyle = {
    backgroundColor: 'var(--color-bg)',
    width: '100%',
    maxHeight: '90vh',
    borderTopLeftRadius: '2rem',
    borderTopRightRadius: '2rem',
    padding: 'var(--space-md)',
    position: 'relative',
    overflowY: 'auto',
};

const closeButtonStyle = {
    position: 'absolute',
    top: '1.5rem',
    right: '1.5rem',
    padding: '0.5rem',
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.2)',
};

const contentLayout = {
    display: 'grid',
    gridTemplateColumns: 'minmax(300px, 1fr) 2fr',
    gap: 'var(--space-lg)',
    maxWidth: '1200px',
    margin: '0 auto',
};

const imageSection = {
    backgroundColor: 'var(--color-bg-alt)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '8rem',
    height: '400px',
};

const detailsSection = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const titleStyle = {
    fontSize: '2.5rem',
    textTransform: 'uppercase',
};

const descriptionStyle = {
    color: 'var(--color-text-muted)',
    fontSize: '1.1rem',
};

const optionGroup = {
    borderTop: '1px solid var(--color-border)',
    paddingTop: 'var(--space-sm)',
};

const breadGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.5rem',
    marginTop: '0.5rem',
};

const optionButtonStyle = {
    padding: '1rem',
    border: '1.5px solid var(--color-border)',
    borderRadius: '0.5rem',
    textAlign: 'left',
    fontWeight: '600',
    transition: 'var(--transition-smooth)',
};

const extrasList = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginTop: '0.5rem',
};

const extraItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem',
    border: '1px solid var(--color-border)',
    borderRadius: '0.5rem',
    cursor: 'pointer',
};

const textareaStyle = {
    width: '100%',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'white',
    height: '100px',
    fontFamily: 'inherit',
    marginTop: '0.5rem',
};

const footerStyle = {
    display: 'flex',
    gap: 'var(--space-md)',
    marginTop: 'var(--space-md)',
    padding: 'var(--space-sm) 0',
    borderTop: '2px solid var(--color-text)',
    position: 'sticky',
    bottom: 0,
    backgroundColor: 'var(--color-bg)',
};

const quantityStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    border: '1.5px solid var(--color-text)',
    borderRadius: '3rem',
    padding: '0 1rem',
};

const submitButtonStyle = {
    flex: 1,
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '1.5rem',
    borderRadius: '3rem',
    fontWeight: '800',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
};

export default ProductModal;
