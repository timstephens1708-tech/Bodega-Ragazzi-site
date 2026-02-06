import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu as MenuIcon, Instagram } from 'lucide-react';

const TikTokIcon = ({ size = 22 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.73 8.73 0 0 1-1.89-1.42l-.01 7.14c0 .59-.04 1.19-.17 1.77-.44 2.19-2.01 4.23-4.12 4.97-2.12.8-4.6.55-6.48-.92a7.39 7.39 0 0 1-2.58-4.66c-.19-1.92.42-3.93 1.7-5.38C6.18 8.94 8.01 8.04 10 7.93v4.03c-1.3.17-2.5 1.05-2.9 2.29-.46 1.4-.04 3.07 1.04 4.09.91.81 2.22 1.04 3.39.75 1.13-.26 2.12-1.12 2.44-2.23.1-.42.12-.86.12-1.29V.02h-.57z" />
    </svg>
);

const Header = ({ cartCount, onOpenCart }) => {
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '') || 'home';
            setActiveSection(hash);
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Set initial

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const getLinkStyle = (name) => ({
        ...navLinkStyle,
        borderBottom: activeSection === name ? '2px solid white' : '2px solid transparent',
    });

    return (
        <header style={headerStyle}>
            <div className="container" style={headerContainerStyle}>
                <div style={logoStyle}>BODEGA RAGAZZI</div>
                <nav style={navStyle}>
                    <a href="#menu" style={getLinkStyle('menu')} className="bold-text">Menu</a>
                    <a href="#about" style={getLinkStyle('about')} className="bold-text">Over ons</a>
                    <a href="#contact" style={getLinkStyle('contact')} className="bold-text">Contact</a>
                    <div style={socialsStyle}>
                        <a href="https://www.instagram.com/pizza__ragazzi/" target="_blank" rel="noreferrer" aria-label="Instagram" style={socialLinkStyle}>
                            <Instagram size={22} />
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok" style={socialLinkStyle}>
                            <TikTokIcon size={22} />
                        </a>
                    </div>
                    <button style={cartButtonStyle} onClick={onOpenCart}>
                        <ShoppingCart size={20} />
                        <span style={cartCountStyle}>{cartCount}</span>
                    </button>
                    <button style={mobileMenuButtonStyle}>
                        <MenuIcon size={24} />
                    </button>
                </nav>
            </div>
        </header>
    );
};

const headerStyle = {
    padding: 'var(--space-sm) 0',
    borderBottom: '1px solid var(--color-border)',
    position: 'sticky',
    top: 0,
    backgroundColor: 'var(--color-bg)',
    zIndex: 100,
    backdropFilter: 'blur(10px)',
};

const headerContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const logoStyle = {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '-0.05em',
};

const navStyle = {
    display: 'flex',
    gap: 'var(--space-md)',
    alignItems: 'center',
};

const cartButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    border: '1.5px solid var(--color-text)',
    borderRadius: '2rem',
    fontWeight: '600',
};

const cartCountStyle = {
    backgroundColor: 'var(--color-text)',
    color: 'var(--color-bg)',
    padding: '0.1rem 0.5rem',
    borderRadius: '1rem',
    fontSize: '0.8rem',
};

const navLinkStyle = {
    paddingBottom: '2px',
    transition: 'var(--transition-smooth)',
};

const socialsStyle = {
    display: 'flex',
    gap: '1.25rem',
    alignItems: 'center',
    marginLeft: 'var(--space-sm)',
};

const socialLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'inherit',
    transition: 'var(--transition-smooth)',
    opacity: 0.8,
};

const mobileMenuButtonStyle = {
    display: 'none', // Build for desktop first, add mobile later
};

export default Header;
