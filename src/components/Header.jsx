import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import kamron from "../assets/light.svg";

// Выносим CartButton, чтобы он принимал пропсы
const CartButton = ({ count }) => (
  <motion.button 
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="btn btn-info p-2 rounded-3 position-relative shadow-sm text-white border-0 d-flex align-items-center justify-content-center"
  >
    <svg style={{ width: '22px', height: '22px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
    
    {count > 0 && (
      <motion.span 
        key={count}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-white text-info border border-info" 
        style={{ fontSize: '10px', minWidth: '20px', height: '20px', lineHeight: '18px' }}
      >
        {count}
      </motion.span>
    )}
  </motion.button>
);

const Header = ({ cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Следим за скроллом для эффекта прозрачности
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Order', href: '#menu' },
    { name: 'Company', href: '#intro' },
    { name: 'FAQ', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <header className={`fixed-top transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-2' : 'bg-transparent py-3'}`} 
            style={{ backdropFilter: isScrolled ? 'blur(10px)' : 'none', transition: '0.3s all ease' }}>
      <nav className="navbar navbar-expand-lg container px-3 px-lg-5">
        
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src={kamron} alt="Logo" style={{ height: '35px', width: 'auto', transition: '0.3s' }} 
               className={isScrolled ? 'scale-95' : ''} />
        </a>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-1 gap-lg-4 fw-bold text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>
            {navLinks.map((link) => (
              <li className="nav-item position-relative group" key={link.name}>
                <a className="nav-link text-secondary hover-info px-2" href={link.href}>
                  {link.name}
                </a>
                {/* Линия при наведении (CSS ниже) */}
                <div className="nav-underline"></div>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex align-items-center gap-3">
          <div className="d-none d-sm-block text-end me-2">
            <small className="text-muted d-block" style={{ fontSize: '10px' }}>Support</small>
            <span className="fw-bold text-dark" style={{ fontSize: '13px' }}>+01 233 2533</span>
          </div>
          <CartButton count={cartCount} />
        </div>

      </nav>

      <style>{`
        .hover-info {
          transition: color 0.3s ease;
        }
        .hover-info:hover {
          color: #4db6ac !important;
        }
        .nav-underline {
          height: 2px;
          width: 0;
          background: #4db6ac;
          transition: width 0.3s ease;
          position: absolute;
          bottom: 5px;
          left: 8px;
        }
        .nav-item:hover .nav-underline {
          width: calc(100% - 16px);
        }
        .transition-all { transition: all 0.3s ease; }
      `}</style>
    </header>
  );
};

export default Header;
