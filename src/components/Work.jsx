import React from "react";
import Home from "../assets/home.png";
import Fries from "../assets/fries.png";
import Phone from "../assets/phone.png";

const Work = () => {
  const steps = [
    {
      id: 1,
      title: "Adapt your menu items",
      desc: "Easily adapt your menu using the Webflow CMS and allow customers to browse your items.",
      img: Fries,
      icon: "🛒",
    },
    {
      id: 2,
      title: "Accept online orders",
      desc: "Let your customers order and pay via the powerful ecommerce system, or simply call.",
      img: Phone,
      icon: "📱",
    },
    {
      id: 3,
      title: "Manage delivery",
      desc: "Manage your own logistics and take orders simply through the ecommerce system.",
      img: Home,
      icon: "🏠",
    },
  ];

  return (
    <section className="container py-5 my-lg-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold" style={{ color: "#2c6e6a" }}>
          How it works.
        </h2>
        <div
          className="mx-auto mt-2"
          style={{
            width: "60px",
            height: "4px",
            backgroundColor: "#4db6ac",
            borderRadius: "2px",
          }}
        />
      </div>

      <div className="row g-4 justify-content-center">
        {steps.map((step) => (
          <div className="col-md-4 text-center" key={step.id}>
            <div className="position-relative d-inline-block mb-4">
              {/* Основной круг с изображением */}
              <div
                className="rounded-circle border border-5 border-white shadow-lg overflow-hidden bg-light"
                style={{ width: "180px", height: "180px" }}
              >
                <img
                  src={step.img}
                  className="w-100 h-100 object-fit-cover transform-hover"
                  alt={step.title}
                />
              </div>

              {/* Плавающий бейдж с иконкой */}
              <div
                className="position-absolute top-0 start-100 translate-middle bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center border"
                style={{ width: "50px", height: "50px", zIndex: 2 }}
              >
                <span className="fs-4">{step.icon}</span>
              </div>
            </div>

            <h4 className="fw-bold h5 mb-3 px-2">{step.title}</h4>
            <p className="text-muted small px-xl-4 leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        .transform-hover { transition: transform 0.4s ease; }
        .transform-hover:hover { transform: scale(1.1); }
      `}</style>
    </section>
  );
};

export default Work;
