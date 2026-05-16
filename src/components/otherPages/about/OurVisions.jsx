// langaugewala/src/components/otherPages/about/OurVisions.jsx

import React from "react";

export default function OurVisions() {
  return (
    <section className="section-vison tf-spacing-8 pt-0 page-about">
      <div className="tf-container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="images wow fadeInLeft">
              <img
                src="/images/section/how_its_work.svg"
                alt="How it works"
                className="vision-image"
              />
            </div>
          </div>

          <div className="col-lg-5">
            <div className="vision-content">
              <h2 className="fw-7 font-cardo wow fadeInUp">
                How Languagewala Works
              </h2>

              <p className="vision-intro wow fadeInUp">
                We make course selection simple and transparent for every learner.
              </p>

              <br />

              <div className="steps">
                <div className="step wow fadeInUp">
                  <h3>1. Choose Your Language</h3>
                  <p>Select the language and your learning needs.</p>
                </div>

                <br />

                <div className="step wow fadeInUp">
                  <h3>2. Explore Courses</h3>
                  <p>
                    Browse courses based on your budget, level, and learning style.
                  </p>
                </div>

                <br />

                <div className="step wow fadeInUp">
                  <h3>3. Compare Options</h3>
                  <p>
                    Check course details, fees, duration, and reviews.
                  </p>
                </div>

                <br />

                <div className="step wow fadeInUp">
                  <h3>4. Select the Right Course</h3>
                  <p>Pick the course that fits your goals.</p>
                </div>

                <br />

                <div className="step wow fadeInUp">
                  <h3>5. Connect with Institutes</h3>
                  <p>Contact the institute and start learning.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row align-items-stretch" style={{ marginTop: "60px" }}>
          <div className="col-lg-6">
            <div class="tf-container">
              <div className="row">
                <div className="col-12">
                  <div className="heading-section text-center mt-60 mb-70">

                    <h2 className="fw-7 font-cardo wow fadeInUp mb-30">
                      How We Help Learners
                    </h2>

                    <div
                      className="sub fs-15 wow fadeInUp"
                      style={{
                        maxWidth: "980px",
                        margin: "0 auto",
                        lineHeight: "2.1",
                      }}
                    >
                      <p className="mb-12">
                        We focus on giving you the right information so you can choose the right course.
                      </p>

                      <ul
                        style={{
                          listStyle: "disc",
                          display: "inline-block",
                          textAlign: "left",
                          margin: "10px auto 20px",
                          paddingLeft: "25px",
                        }}
                      >
                        <li className="mb-8">●	All options in one place</li>
                        <li className="mb-8">●	Simple filters to match your needs</li>
                        <li className="mb-8">●	Trusted insights based on real feedback</li>
                        <li className="mb-8">●	Courses for different levels and goals</li>
                      </ul>

                      <p className="mb-12">
                        We help you avoid wasting time and money on poor-quality institutes or unverified tutors by showing only reliable options.
                      </p>

                      <p className="mb-0">
                        You can compare institutes based on teaching quality, fees, reviews, class format, and results, so you can make informed decisions with confidence.
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6" style={{ backgroundColor: "#3E4095", color: "white" }}>
            <div class="tf-container">
              <div className="row">
                <div className="col-12">
                  <div className="heading-section text-center mt-60 mb-70">

                    <h2 className="fw-7 font-cardo wow fadeInUp mb-30" style={{ color: "white", margin: "5px" }}>
                      How We Help Institutes
                    </h2>

                    <div
                      className="sub fs-15 wow fadeInUp"
                      style={{
                        maxWidth: "980px",
                        margin: "0 auto",
                        lineHeight: "2.1",
                      }}
                    >
                      <p className="mb-12">
                        Languagewala also helps institutes and tutors to grow.
                      </p>
                      <p className="mb-12">
                        We give them a platform to reach the right students and build trust.
                      </p>

                      <ul
                        style={{
                          listStyle: "disc",
                          display: "inline-block",
                          textAlign: "left",
                          margin: "10px auto 20px",
                          paddingLeft: "25px",
                        }}
                      >
                        <li className="mb-8">● Get more visibility</li>
                        <li className="mb-8">● Connect with genuine students</li>
                        <li className="mb-8">● Showcase courses clearly</li>
                      </ul>

                      <p className="mb-12">
                        We support institutes and tutors who focus on quality teaching and real student outcomes.
                      </p>

                      <p className="mb-0">
                        We also encourage better standards in the industry by promoting quality, accountability, and student satisfaction.
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}