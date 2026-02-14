import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CartButton = () => {
  const [count, setCount] = useState(0);

  return (
    <button 
      className="btn btn-info p-2 rounded-3 position-relative shadow-sm text-white border-0"
      onClick={() => setCount(count + 1)}
      style={{ transition: 'transform 0.2s' }}
      onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
      onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      
      <AnimatePresence>
        {count > 0 && (
          <motion.span 
            key={count} 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-white text-info border border-info" 
            style={{ 
              fontSize: '10px', 
              width: '20px', 
              height: '20px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

export default CartButton;
