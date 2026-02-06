import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
    const total = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={overlayStyle}
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={drawerStyle}
                    >
                        <div style={headerStyle}>
                            <h2 className="bold-text">Jouw Bestelling</h2>
                            <button onClick={onClose} style={closeButtonStyle}><X size={24} /></button>
                        </div>

                        <div style={itemsContainer}>
                            {cartItems.length === 0 ? (
                                <div style={emptyStateStyle}>
                                    <p>Je mandje is nog leeg...</p>
                                    <button onClick={onClose} style={continueButtonStyle}>BEKIJK MENU</button>
                                </div>
                            ) : (
                                cartItems.map((item, index) => (
                                    <div key={index} style={itemStyle}>
                                        <div style={itemHeader}>
                                            <span className="bold-text">{item.name}</span>
                                            <span>€{item.totalPrice.toFixed(2)}</span>
                                        </div>
                                        <div style={itemMeta}>
                                            {item.selectedBread} • {item.extras.join(', ') || 'Geen extras'}
                                        </div>
                                        <div style={itemFooter}>
                                            <div style={quantityControls}>
                                                <button onClick={() => onUpdateQuantity(index, -1)}><Minus size={16} /></button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => onUpdateQuantity(index, 1)}><Plus size={16} /></button>
                                            </div>
                                            <button onClick={() => onRemoveItem(index)} style={removeButtonStyle}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div style={footerStyle}>
                                <div style={totalRow}>
                                    <span className="bold-text">TOTAAL</span>
                                    <span className="bold-text" style={{ fontSize: '1.5rem' }}>€{total.toFixed(2)}</span>
                                </div>
                                <button style={checkoutButtonStyle} onClick={onCheckout}>
                                    AFREKENEN
                                </button>
                                <p style={subText}>Inclusief BTW. Excl. eventuele bezorgkosten.</p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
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
    zIndex: 1000,
};

const drawerStyle = {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    maxWidth: '450px',
    backgroundColor: 'var(--color-bg)',
    zIndex: 1001,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
};

const headerStyle = {
    padding: 'var(--space-md)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--color-border)',
};

const closeButtonStyle = {
    padding: '0.5rem',
};

const itemsContainer = {
    flex: 1,
    overflowY: 'auto',
    padding: 'var(--space-md)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const itemStyle = {
    paddingBottom: 'var(--space-sm)',
    borderBottom: '1px solid var(--color-border)',
};

const itemHeader = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.1rem',
    marginBottom: '0.25rem',
};

const itemMeta = {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    marginBottom: '1rem',
};

const itemFooter = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const quantityControls = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    border: '1px solid var(--color-text)',
    borderRadius: '2rem',
    padding: '0.25rem 0.75rem',
};

const removeButtonStyle = {
    color: '#ff4444',
    opacity: 0.6,
};

const emptyStateStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: 'var(--space-md)',
    textAlign: 'center',
};

const continueButtonStyle = {
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '1rem 2rem',
    borderRadius: '2rem',
    fontWeight: '800',
};

const footerStyle = {
    padding: 'var(--space-md)',
    borderTop: '2px solid var(--color-text)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
};

const totalRow = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
};

const checkoutButtonStyle = {
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '1.5rem',
    borderRadius: '3rem',
    fontWeight: '800',
    fontSize: '1.2rem',
    textTransform: 'uppercase',
};

const subText = {
    fontSize: '0.75rem',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
};

export default Cart;
