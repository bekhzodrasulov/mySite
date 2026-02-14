import React from 'react';
import { motion } from 'framer-motion'; 
import Cafe from "../assets/Cafe.png";
import Order from "../assets/Order.png";
import Classic from "../assets/Classic.svg";
const CallStore = () => {
  const styles = {
    title: { color: '#4db6ac', fontWeight: '800', lineHeight: '1.2' },
    btnCustom: { 
      backgroundColor: '#4db6ac', 
      borderColor: '#4db6ac', 
      color: 'white',
      boxShadow: '0 4px 14px rgba(77, 182, 172, 0.4)' 
    },
    imgWrapper: { position: 'relative', width: '100%', maxWidth: '550px', margin: '0 auto' },
    overlayCard: {
      position: 'absolute',
      bottom: '10%',
      right: '-5%',
      width: '180px',
      zIndex: 2,
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      background: 'rgba(255, 255, 255, 0.9)',
      boxShadow: '0 15px 35px rgba(0,0,0,0.15)'
    }
  };

  return (
    <section className="container py-5 overflow-hidden">
      
      <div className="row align-items-center mb-5 py-lg-5 p-4 mx-1 bg-white shadow-sm rounded-5 border-start border-5 border-info">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="col-md-6 mb-5 mb-md-0"
        >
          <div style={styles.imgWrapper}>
            <img 
              src={Order} 
              alt="Order Online" 
              className="img-fluid rounded-5 shadow-lg"
              style={{ transition: 'transform 0.3s ease' }}
            />
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={styles.overlayCard} 
              className="p-3 d-none d-md-block"
            >
               <img src={Classic} className="img-fluid rounded-3 mb-2" alt="Promo" style={{ height: '60px' }} />
               <p className="small fw-bold m-0">Classic Burger</p>
               <span className="text-info small">Added to cart! ✅</span>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="col-md-6 ps-md-5 text-center text-md-start"
        >
          <h2 className="display-5 mb-4" style={styles.title}>Order online with our simple checkout.</h2>
          <p className="text-muted fs-5 mb-4">
            Get your favorite meals delivered fast. Our intuitive checkout process makes ordering a breeze.
          </p>
          <button className="btn px-5 py-3 fw-bold rounded-pill shadow-sm hover-up" style={styles.btnCustom}>
            See our FAQ
          </button>
        </motion.div>
      </div>

      <div className="row align-items-center py-5 mt-5">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-md-6 order-2 order-md-1 text-center text-md-start"
        >
          <h2 className="display-5 mb-4" style={styles.title}>Call our store and takeaway when it suits you best.</h2>
          <p className="text-muted fs-5 mb-4">
            Prefer to pick up? Call us directly and your order will be ready exactly when you arrive.
          </p>
          <a href="tel:+012332533" className="btn px-5 py-3 fw-bold rounded-pill d-inline-flex align-items-center gap-2" style={styles.btnCustom}>
            <span className="fs-5">📞</span> Ph. +01 233 2533
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="col-md-6 order-1 order-md-2 mb-5 mb-md-0 text-center"
        >
          <div className="position-relative d-inline-block">
             <img 
              src={Cafe} 
              alt="Our Store" 
              className="img-fluid rounded-5 shadow-2-strong"
              style={{ maxHeight: '480px', border: '10px solid white' }}
            />
            <motion.div 
              whileHover={{ rotate: 15 }}
              className="position-absolute bottom-0 start-0 translate-middle-x bg-dark p-4 rounded-4 shadow-lg mb-5 ms-5"
            >
               <span className="text-white fs-2">📋</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default CallStore;
