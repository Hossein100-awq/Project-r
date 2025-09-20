import React from "react";
import i from "./../assets/pexels-lum3n-44775-322207 (1).jpg";

const Intro = () => {
  return (
    <section className="intro container py-5" id="about">
      <div
        className="row align-items-center"
        data-aos="fade-up"
        data-aos-duration="1200"
      >
        <div
          style={{ transition: "0.5s", overflow: "hidden" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          className="col-md-6 mb-4 mb-md-0"
          data-aos="zoom-in"
        >
          <img
            src={i}
            alt="Fashion"
            className="img-fluid rounded-4 shadow-lg intro-image"
          />
        </div>
        <div
          className="col-md-6 intro-copy"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <h2 className="mb-3 display-5 fw-bold text-gradient">Dressing Up Dreams</h2>
          <p className="text fs-5 lh-lg">
            Dressing Up Dreams is an exciting way to find new outfits, try
            different styles, and express your personality through fashion.
          </p>
          <a href="#"
             className="btn btn-primary btn-lg mt-3 shadow-sm hover-lift">
            Explore Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Intro;
