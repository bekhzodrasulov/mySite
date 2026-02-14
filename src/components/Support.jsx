import React from 'react';
import Abed from "../assets/Abed.png";

const Support = () => {
  return (
    <section className="container-fluid p-0 my-5 overflow-hidden">
      <div className="row g-0">
        
        <div className="col-md-6 position-relative">
          <div className="h-100 overflow-hidden">
            <img 
              src={Abed} 
              alt="Support local food" 
              className="w-100 h-100 object-fit-cover transition-all duration-500 hover-zoom"
              style={{ minHeight: '500px', transition: 'transform 0.6s ease' }}
            />
          </div>
        </div>

        <div 
          className="col-md-6 d-flex align-items-center justify-content-center p-5" 
          style={{ backgroundColor: '#4db6ac', minHeight: '500px' }}
        >
          <div className="text-white px-lg-5">
            <h2 className="display-4 fw-bold mb-4 lh-sm">
              <span className="opacity-50 d-block mb-1" style={{ fontSize: '0.8em' }}>Support</span>
              Good food <br className="d-none d-lg-block" /> 
              and local business.
            </h2>
            <p className="lead mb-5 opacity-75 d-none d-sm-block">
              Every order helps us source fresh ingredients <br /> 
              directly from our local community farmers.
            </p>
            <button 
              className="btn btn-light btn-lg px-5 py-3 fw-extrabold shadow-sm transition-transform" 
              style={{ 
                borderRadius: '12px', 
                color: '#4db6ac',
                fontSize: '1.1rem',
                letterSpacing: '0.5px'
              }}
            >
              Order Now
            </button>
          </div>
        </div>

      </div>

      <style>{`
        .hover-zoom:hover { transform: scale(1.05); }
        .transition-transform:hover { transform: translateY(-3px); }
        .fw-extrabold { font-weight: 800; }
      `}</style>
    </section>
  );
};

export default Support;
