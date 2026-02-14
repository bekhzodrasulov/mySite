import React, { useState } from "react";

// ОБЯЗАТЕЛЬНЫЕ ИМПОРТЫ (проверьте пути к файлам)
import Bacon from "../assets/Bacon.svg";
import Cali from "../assets/Cali.svg";
import Classic from "../assets/Classic.svg";
import Dream from "../assets/Dream.svg";
import Hamburger from "../assets/Hamburger.svg";
import Spicy from "../assets/Spicy.svg";

const Menu = ({ onAdd }) => {
  const [quantities, setQuantities] = useState({});

  const burgers = [
    { id: 1, name: "Burger Dreams", price: 9.2, img: Dream },
    { id: 2, name: "Burger Waldo", price: 10.0, img: Hamburger },
    { id: 3, name: "Burger Cali", price: 8.0, img: Cali },
    { id: 4, name: "Burger Bacon Buddy", price: 9.99, img: Bacon },
    { id: 5, name: "Burger Spicy", price: 9.2, img: Spicy },
    { id: 6, name: "Burger Classic", price: 8.0, img: Classic },
  ];

  const handleQtyChange = (id, val) => {
    const value = parseInt(val);
    setQuantities((prev) => ({
      ...prev,
      [id]: value > 0 ? value : 1,
    }));
  };

  return (
    <section className="container py-5 text-center">
      <div className="mx-auto mb-5" style={{ maxWidth: '600px' }}>
        <h2 className="display-5 mb-2 fw-bold" style={{ color: "#4db6ac" }}>
          Browse our menu
        </h2>
        <p className="text-muted">
          Use our menu to place an order online, or phone our store.
        </p>
      </div>

      {/* Категории */}
      <div className="d-flex justify-content-center gap-3 mb-5">
        {["Burgers", "Sides", "Drinks"].map((cat, i) => (
          <button
            key={cat}
            className={`btn px-4 rounded-pill fw-bold ${
              i === 0 ? "btn-info text-white" : "btn-outline-secondary border text-dark"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Список товаров */}
      <div className="row g-4 text-start">
        {burgers.map((burger) => (
          <div className="col-lg-6" key={burger.id}>
            <div className="card border-0 shadow-sm p-3 rounded-4 h-100 border-hover transition">
              <div className="d-flex flex-column flex-sm-row align-items-center gap-3">
                <img
                  src={burger.img}
                  alt={burger.name}
                  className="rounded-4 object-fit-contain bg-light p-2"
                  style={{ width: "140px", height: "120px" }}
                />
                <div className="flex-grow-1 w-100">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold m-0 text-dark" style={{ fontSize: '1.1rem' }}>
                      {burger.name}
                    </h5>
                    <span className="text-info fw-bold">
                      ${burger.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-muted small mb-3">
                    Premium beef patty with our signature secret sauce and fresh greens.
                  </p>

                  <div className="d-flex align-items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={quantities[burger.id] || 1}
                      onChange={(e) => handleQtyChange(burger.id, e.target.value)}
                      className="form-control text-center border-light-subtle"
                      style={{ width: "70px", height: "40px", borderRadius: "8px" }}
                    />
                    <button
                      onClick={() => onAdd(burger, quantities[burger.id] || 1)}
                      className="btn btn-info text-white w-100 py-2 rounded-3 fw-bold shadow-sm"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-outline-info mt-5 px-5 py-2 rounded-pill fw-bold border-2">
        See Full Menu
      </button>

      <style>{`
        .transition { transition: all 0.3s ease; }
        .border-hover:hover { 
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </section>
  );
};

export default Menu;
