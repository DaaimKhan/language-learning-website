import React from "react";

const features = [
  {
    title: "Reach More Students",
    desc: "Get discovered by students looking for language courses based on budget, location, and learning style.",
  },
  {
    title: "Increase Your Income",
    desc: "More visibility means more student inquiries, better enrollments, and higher earning potential.",
  },
  {
    title: "Showcase Your Expertise",
    desc: "Highlight your teaching experience, course details, student reviews, and learning methods.",
  },
  {
    title: "Flexible Teaching Modes",
    desc: "List online classes, offline classes, or hybrid learning options.",
  },
  {
    title: "Build Trust with Reviews",
    desc: "Positive student feedback helps you attract more learners.",
  },
  {
    title: "Simple Course Listing",
    desc: "Register your course easily and present all key details clearly.",
  },
];

export default function Process() {
  return (
    <section className="section-why tf-spacing-3 pt-0 page-about">
      <div
        className="tf-container"
        style={{
          backgroundColor: "#3E4095",
          color: "white",

          padding: "30px 30px",
          borderRadius: "20px",
        }}
      >
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11 col-12">
            <div className="heading-section text-center">
              <h2
                className="fw-7 font-cardo wow fadeInUp"
                style={{
                  color: "white",
                  marginBottom: "55px",
                  lineHeight: "1.3",
                }}
              >
                Why Join Languagewala as a Teacher?
              </h2>

              <div className="row g-4">
                {features.map((item, index) => (
                  <div className="col-md-6" key={index}>
                    <div
                      style={{
                        height: "100%",
                        padding: "30px 25px",
                        border: "1px solid rgba(255,255,255,0.15)",
                        borderRadius: "18px",
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(4px)",
                        transition: "0.3s ease",
                      }}
                    >
                      <h3
                        className="fw-7 font-cardo"
                        style={{
                          color: "white",
                          marginBottom: "18px",
                          fontSize: "32px",
                          lineHeight: "1.3",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="mb-0"
                        style={{
                          color: "white",
                          lineHeight: "1.9",
                          fontSize: "16px",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}