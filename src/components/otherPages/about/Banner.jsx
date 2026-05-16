// langaugewala/src/components/otherPages/about/Banner.jsx

import React from "react";

export default function Banner() {
  return (
    <section className="section-start-banner tf-spacing-1 pt-0">
      <div className="tf-container">
        <div className="row">
          <div className="col-lg-12">
            <div className="main-section">
              <div className="heading-section style-white mb-0">
                <h2 className="font-cardo wow fadeInUp">
                  Join Thousands of <br /> Learners Today
                </h2>

                <p className="sub wow fadeInUp">
                  Start your learning journey with the right course and the
                  right guidance.
                </p>
              </div>

              <button
                type="button"
                className="tf-btn"
                onClick={() => {
                  if (window.openHomePopupForm) {
                    window.openHomePopupForm();
                  }
                }}
              >
                Get Started <i className="icon-arrow-top-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}