import React from 'react';

const Footer = () => {
  const footerLinkStyle = {
    textDecoration: 'none',
    color: '#6c757d',
    fontSize: '14px',
    marginBottom: '10px',
    display: 'block'
  };

  const titleStyle = {
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '20px',
    textTransform: 'uppercase',
    color: '#333'
  };

  return (
    <footer className="bg-light pt-5 pb-4 mt-5 border-top">
      <div className="container">
        <div className="row g-4">
          
          <div className="col-lg-5 mb-4">
            <div className="d-flex align-items-center mb-3">
              <div className="bg-info rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <span className="text-white fw-bold">P</span>
              </div>
            </div>
            <p className="text-muted small w-75">
              Takeaway & Delivery template for small - medium businesses.
            </p>
          </div>

          {/* Колонки со ссылками */}
          <div className="col-lg-2 col-md-4">
            <h6 style={titleStyle}>Company</h6>
            <a href="#" style={footerLinkStyle}>Home</a>
            <a href="#" style={footerLinkStyle}>Order</a>
            <a href="#" style={footerLinkStyle}>FAQ</a>
            <a href="#" style={footerLinkStyle}>Contact</a>
          </div>

          <div className="col-lg-2 col-md-4">
            <h6 style={titleStyle}>Template</h6>
            <a href="#" style={footerLinkStyle}>Style Guide</a>
            <a href="#" style={footerLinkStyle}>Changelog</a>
            <a href="#" style={footerLinkStyle}>License</a>
            <a href="#" style={footerLinkStyle}>Webflow University</a>
          </div>

          <div className="col-lg-2 col-md-4">
            <h6 style={titleStyle}>Flowbase</h6>
            <a href="#" style={footerLinkStyle}>More Templates</a>
          </div>
        </div>

        <div className="row mt-5 pt-4 border-top align-items-center">
          <div className="col-md-6 text-muted small">
            Built by <span className="text-info fw-bold">Flowbase</span> · Powered by <span className="text-info fw-bold">Webflow</span>
          </div>
          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <div className="d-flex justify-content-md-end gap-3 text-muted">
              <i className="bi bi-instagram">📸</i>
              <i className="bi bi-twitter">🐦</i>
              <i className="bi bi-youtube">🎥</i>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
