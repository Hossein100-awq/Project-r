import React, { useContext } from "react";
import { DarkModeContext } from "../Context/DarkModeContext";
import img from "./../assets/logo-design-1528104_640.jpg";

const Navbar = () => {
  const { dark, setDark } = useContext(DarkModeContext);

  return (
    <>
      <header className="navbar-wrapper shadow-sm sticky-top" data-aos="fade-down">
        <nav className="navbar navbar-expand-lg container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src={img} alt="Logo" className="brand-logo me-2" />
            <span className="fw-bold text-primary fs-4">Fashion</span>
          </a>

          <div className="ms-auto d-flex align-items-center gap-3">
            <a
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasScrolling"
              aria-controls="offcanvasScrolling"
              className="nav-link text-decoration-none text-primary fw-semibold nav-hover"
              href="#about"
            >
              ABOUT
            </a>

            <button
              className="btn btn-outline-primary shadow-sm theme-toggle-btn"
              onClick={() => setDark((prev) => !prev)}
            >
              {dark ? "🌞 Light" : "🌙 Dark"}
            </button>
          </div>
        </nav>
      </header>

      <div
        className="offcanvas offcanvas-start"
        data-bs-scroll="true"
        data-bs-backdrop="false"
        tabIndex="-1"
        id="offcanvasScrolling"
        aria-labelledby="offcanvasScrollingLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasScrollingLabel">
            Fashion
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <p>
            At Fashion, we believe clothing is more than fabric — it’s
            self-expression. Founded with a passion for style and quality, our
            mission is to make fashion accessible, comfortable, and
            confidence-boosting for everyone.
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
