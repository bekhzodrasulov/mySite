import React from "react";
import { motion } from "framer-motion"; 
import logo from "../assets/photo 1.png";

const HERO_CONTENT = {
  title: "Beautiful food & takeaway,",
  highlight: "delivered",
  subtitle: "to your door.",
  description: "Experience the finest local cuisine from the comfort of your home. Fresh ingredients, lightning-fast delivery, and flavors that pop.",
  stats: {
    rating: "4.8 out of 5",
    count: "2000+ reviews",
    platform: "Trustpilot"
  }
};

const Hero = () => {
  return (
    <section className="py-5 px-3 overflow-hidden">
      <div className="container">
        <div className="row align-items-center gy-5">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="col-lg-6"
          >
            <div className="pe-lg-5">
              <h1 className="display-3 fw-bold lh-sm mb-4">
                {HERO_CONTENT.title}{" "}
                <span className="text-info">{HERO_CONTENT.highlight}</span> {HERO_CONTENT.subtitle}
              </h1>
              
              <p className="text-secondary fs-5 mb-4 opacity-75" style={{ maxWidth: "480px" }}>
                {HERO_CONTENT.description}
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <button className="btn btn-info btn-lg px-5 py-3 rounded-pill fw-bold text-white shadow-lg border-0 transform-hover">
                  Place an Order
                </button>
                <button className="btn btn-outline-dark btn-lg px-4 py-3 rounded-pill fw-bold border-2">
                  View Menu
                </button>
              </div>

              <div className="pt-2 border-top d-inline-block">
                <div className="d-flex align-items-center gap-2 text-success fw-bolder">
                  <span className="fs-4">★★★★★</span>
                  <span className="text-dark">{HERO_CONTENT.stats.platform}</span>
                </div>
                <p className="small text-secondary mt-1">
                  <span className="text-info fw-bold">{HERO_CONTENT.stats.rating}</span> based on {HERO_CONTENT.stats.count}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-lg-6 position-relative"
          >
            <div 
              className="position-relative z-1 shadow-lg border border-5 border-white overflow-hidden hover-zoom"
              style={{ borderRadius: "60px" }}
            >
              <img 
                src={logo} 
                alt="Delicious Gourmet Meal" 
                className="img-fluid w-100 transition-all"
                style={{ objectFit: 'cover', minHeight: '400px' }}
              />
            </div>

            
            <div 
              className="position-absolute bg-white p-3 rounded-4 shadow-lg z-2 d-flex align-items-center gap-2 bounce-slow"
              style={{ bottom: "15%", left: "-10px" }}
            >
               <div className="bg-success-subtle p-2 rounded-circle">✅</div>
               <small className="fw-bold">Fast Delivery</small>
            </div>

            <div 
              className="position-absolute bg-white p-3 rounded-4 shadow-lg z-2 d-flex align-items-center gap-2 bounce-reverse"
              style={{ top: "15%", right: "-10px" }}
            >
               <div className="bg-warning-subtle p-2 rounded-circle">🔥</div>
               <small className="fw-bold">Hot & Fresh</small>
            </div>

            <div 
              className="position-absolute bg-info opacity-10 rounded-circle z-0"
              style={{ width: '400px', height: '400px', top: '-50px', right: '-50px' }}
            ></div>
          </motion.div>

        </div>
      </div>

      <style >{`
        .hover-zoom:hover img { transform: scale(1.05); }
        .transition-all { transition: all 0.5s ease-in-out; }
        .bounce-slow { animation: float 6s ease-in-out infinite; }
        .bounce-reverse { animation: float 5s ease-in-out infinite reverse; }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        .transform-hover:hover {
          transform: translateY(-3px);
          filter: brightness(1.1);
        }
      `}</style>
    </section>
  );
};

export default Hero;