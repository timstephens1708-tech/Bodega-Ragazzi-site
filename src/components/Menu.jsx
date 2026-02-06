import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Info } from 'lucide-react';
import ProductModal from './ProductModal';

const DUMMY_PRODUCTS = [
    { id: 1, name: 'Thomas Special', price: 12.50, category: 'Koud', tags: ['Vega', 'Bestseller'], image: '🥖' },
    { id: 2, name: 'Broike Haas', price: 13.50, category: 'Koud', tags: ['Bestseller'], image: '🥗' },
    { id: 3, name: 'Stephens Special', price: 14.50, category: 'Warm', tags: [], image: '🗾' },
    { id: 4, name: 'Tuna Melt', price: 11.00, category: 'Warm', tags: ['Classic'], image: '🐟' },
    { id: 5, name: 'De Joost 2', price: 7.50, category: 'Joost 2', tags: ['Vega'], image: '👦' },
];

const Menu = ({ onAddToCart }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeFilter, setActiveFilter] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const categories = ['All', 'Warm', 'Koud', 'Vega', 'Joost 2'];
    const filters = ['Vega'];

    const filteredProducts = DUMMY_PRODUCTS.filter(p => {
        const catMatch = activeCategory === 'All' || p.category === activeCategory;
        const filterMatch = !activeFilter || p.tags.includes(activeFilter);
        return catMatch && filterMatch;
    });

    return (
        <section id="menu" style={menuSectionStyle}>
            <div className="container">
                <h2 style={sectionTitleStyle}>Het Menu</h2>

                {/* Category Navigation */}
                <div style={navWrapperStyle}>
                    <div style={categoryNavStyle}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    ...categoryButtonStyle,
                                    backgroundColor: activeCategory === cat ? 'var(--color-text)' : 'transparent',
                                    color: activeCategory === cat ? 'var(--color-bg)' : 'var(--color-text)',
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div style={filterNavStyle}>
                        <Filter size={18} />
                        {filters.map(f => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                                style={{
                                    ...filterButtonStyle,
                                    border: activeFilter === f ? '1px solid var(--color-text)' : '1px solid transparent',
                                    opacity: activeFilter === f ? 1 : 0.6,
                                }}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div style={gridStyle}>
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map(product => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                style={cardStyle}
                            >
                                <div style={cardImageStyle}>{product.image}</div>
                                <div style={cardContentStyle}>
                                    <div style={cardHeaderStyle}>
                                        <h3 style={productNameStyle}>{product.name}</h3>
                                        <span style={priceStyle}>€{product.price.toFixed(2)}</span>
                                    </div>
                                    <div style={tagListStyle}>
                                        {product.tags.map(tag => (
                                            <span key={tag} style={tagStyle}>{tag}</span>
                                        ))}
                                    </div>
                                    <button
                                        style={addButtonStyle}
                                        onClick={() => setSelectedProduct(product)}
                                    >
                                        VOEG TOE
                                    </button>
                                </div>
                                <button
                                    style={infoButtonStyle}
                                    onClick={() => setSelectedProduct(product)}
                                >
                                    <Info size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                        onAddToCart={(config) => {
                            onAddToCart(config);
                            setSelectedProduct(null);
                        }}
                    />
                )}
            </div>
        </section>
    );
};

const menuSectionStyle = {
    padding: 'var(--space-lg) 0',
    backgroundColor: 'var(--color-bg)',
};

const sectionTitleStyle = {
    fontSize: '3rem',
    marginBottom: 'var(--space-md)',
};

const navWrapperStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 'var(--space-lg)',
    flexWrap: 'wrap',
    gap: 'var(--space-md)',
};

const categoryNavStyle = {
    display: 'flex',
    gap: '0.5rem',
};

const categoryButtonStyle = {
    padding: '0.75rem 1.5rem',
    borderRadius: '2rem',
    border: '1.5px solid var(--color-text)',
    fontWeight: '800',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    transition: 'var(--transition-smooth)',
};

const filterNavStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
};

const filterButtonStyle = {
    padding: '0.4rem 0.8rem',
    borderRadius: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '600',
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: 'var(--space-md)',
};

const cardStyle = {
    border: '1px solid var(--color-border)',
    borderRadius: '1.25rem',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'var(--color-bg-alt)', /* Use alt bg for cards */
    transition: 'var(--transition-smooth)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
};

const cardImageStyle = {
    height: '240px',
    backgroundColor: 'var(--color-bg-alt)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '5rem',
};

const cardContentStyle = {
    padding: 'var(--space-sm)',
};

const cardHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '0.5rem',
};

const productNameStyle = {
    fontSize: '1.5rem',
    textTransform: 'uppercase',
    margin: 0,
};

const priceStyle = {
    fontWeight: '800',
    fontSize: '1.2rem',
};

const tagListStyle = {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
};

const tagStyle = {
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    padding: '0.3rem 0.8rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '2rem',
    color: 'var(--color-text)',
};

const addButtonStyle = {
    width: '100%',
    padding: '1rem',
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    fontWeight: '800',
    borderRadius: '0.5rem',
    textTransform: 'uppercase',
};

const infoButtonStyle = {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: '0.5rem',
    borderRadius: '50%',
};

export default Menu;
