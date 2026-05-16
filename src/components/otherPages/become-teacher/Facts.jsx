// import { numberCounters } from "@/data/facts";
import React from "react";

const joinTypes = [
  "Independent Language Tutors",
  "Online Language Trainers",
  "Coaching Institutes",
  "Freelance Teachers",
  "Language Academies",
];

const growthFeatures = [
  {
    title: "Better Visibility",
    desc: "Your courses appear where students are actively comparing options.",
  },
  {
    title: "Targeted Student Leads",
    desc: "Connect with learners genuinely interested in your language programs.",
  },
  {
    title: "Stronger Branding",
    desc: "Build your profile as a trusted teacher or institute.",
  },
  {
    title: "More Enrollments",
    desc: "Convert visibility into real admissions.",
  },
];

const registerSteps = [
  {
    step: "01",
    title: "Sign Up",
    desc: "Create your teacher or institute profile.",
  },
  {
    step: "02",
    title: "Add Your Course Details",
    desc: "Mention language, fees, mode, level, and course features.",
  },
  {
    step: "03",
    title: "Get Listed",
    desc: "Your course becomes visible to thousands of learners.",
  },
  {
    step: "04",
    title: "Start Receiving Student Inquiries",
    desc: "Connect directly and grow your business.",
  },
];

export default function Facts() {
  return (
    <>
      {/* WHO CAN JOIN */}
      <section className="pt-0" style={{ marginBottom: "40px" }}>
        <div
          className="tf-container"
          style={{
            backgroundColor: "#ffffff",
            padding: "55px 25px",
            borderRadius: "22px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}
        >
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-11 col-12">

              <div className="text-center mb-40">
                <h2
                  className="fw-7 font-cardo"
                  style={{
                    color: "#3E4095",
                    marginBottom: "18px",
                    fontSize: "42px",
                    lineHeight: "1.3",
                  }}
                >
                  Who Can Join?
                </h2>
              </div>

              <div className="row g-4 justify-content-center">
                {joinTypes.map((item, index) => (
                  <div className="col-lg-4 col-md-6" key={index}>
                    <div
                      style={{
                        height: "100%",
                        padding: "28px 20px",
                        border: "1px solid #e7eaf3",
                        borderRadius: "18px",
                        background: "#f9fafc",
                        textAlign: "center",
                        transition: "0.3s ease",
                      }}
                    >
                      <h3
                        className="fw-7 font-cardo mb-0"
                        style={{
                          color: "#3E4095",
                          fontSize: "24px",
                          lineHeight: "1.5",
                        }}
                      >
                        {item}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* HOW LANGUAGEWALA HELPS */}
      <section className="pt-0" style={{ marginBottom: "40px" }}>
        <div
          className="tf-container"
          style={{
            background: "#ffffff",
            padding: "55px 25px",
            borderRadius: "22px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}
        >
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-11 col-12">

              <div className="text-center mb-50">
                <h2
                  className="fw-7 font-cardo"
                  style={{
                    color: "#3E4095",
                    marginBottom: "15px",
                    fontSize: "42px",
                    lineHeight: "1.3",
                  }}
                >
                  How Languagewala Helps You Grow
                </h2>

                <p
                  style={{
                    maxWidth: "720px",
                    margin: "0 auto",
                    color: "#555",
                    fontSize: "16px",
                    lineHeight: "1.9",
                  }}
                >
                  Expand your reach, attract serious learners, and build a
                  stronger presence in the language education industry.
                </p>
              </div>

              <div className="row g-4">
                {growthFeatures.map((item, index) => (
                  <div className="col-md-6" key={index}>
                    <div
                      style={{
                        height: "100%",
                        padding: "30px 25px",
                        borderRadius: "18px",
                        background: "#f8f9fc",
                        border: "1px solid #edf0f7",
                      }}
                    >
                      <h3
                        className="fw-7 font-cardo"
                        style={{
                          color: "#3E4095",
                          marginBottom: "14px",
                          fontSize: "26px",
                          lineHeight: "1.4",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="mb-0"
                        style={{
                          color: "#555",
                          fontSize: "15px",
                          lineHeight: "1.8",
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
      </section>

      {/* HOW TO REGISTER */}
      <section className="pt-0" style={{ marginBottom: "40px" }}>
        <div
          className="tf-container"
          style={{
            background: "#3E4095",
            padding: "55px 25px",
            borderRadius: "22px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-11 col-12">

              <div className="text-center mb-50">
                <h2
                  className="fw-7 font-cardo"
                  style={{
                    color: "#ffffff",
                    marginBottom: "15px",
                    fontSize: "42px",
                    lineHeight: "1.3",
                  }}
                >
                  How to Register Your Course
                </h2>

                <p
                  style={{
                    maxWidth: "720px",
                    margin: "0 auto",
                    color: "rgba(255,255,255,0.85)",
                    fontSize: "16px",
                    lineHeight: "1.9",
                  }}
                >
                  Follow a simple process to list your course and start
                  connecting with interested students.
                </p>
              </div>

              <div className="row g-4">
                {registerSteps.map((item, index) => (
                  <div className="col-md-6" key={index}>
                    <div
                      style={{
                        height: "100%",
                        padding: "28px 24px",
                        borderRadius: "20px",
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                    >

                      {/* Number + Title */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                          marginBottom: "18px",
                        }}
                      >
                        <div
                          style={{
                            minWidth: "58px",
                            height: "58px",
                            borderRadius: "50%",
                            background: "#ffffff",
                            color: "#3E4095",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "700",
                            fontSize: "20px",
                          }}
                        >
                          {item.step}
                        </div>

                        <h3
                          className="fw-7 font-cardo mb-0"
                          style={{
                            color: "#ffffff",
                            fontSize: "28px",
                            lineHeight: "1.3",
                          }}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p
                        className="mb-0"
                        style={{
                          color: "rgba(255,255,255,0.85)",
                          fontSize: "15px",
                          lineHeight: "1.8",
                          paddingLeft: "74px",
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
      </section>

      {/* WHY TEACHERS CHOOSE */}
      <section className="pt-0">
        <div className="tf-container">

          <div
            style={{
              background:
                "linear-gradient(135deg, #3E4095 0%, #585CC4 100%)",
              borderRadius: "24px",
              padding: "70px 30px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-100px",
                right: "-100px",
                width: "250px",
                height: "250px",
                background: "rgba(255,255,255,0.06)",
                borderRadius: "50%",
              }}
            />

            <div
              style={{
                position: "absolute",
                bottom: "-90px",
                left: "-90px",
                width: "220px",
                height: "220px",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "50%",
              }}
            />

            <div className="row justify-content-center position-relative">
              <div className="col-xl-9 col-lg-10 col-12">

                <div className="text-center">

                  <span
                    style={{
                      display: "inline-block",
                      padding: "8px 20px",
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "50px",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: "600",
                      marginBottom: "22px",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                    }}
                  >
                    Grow With Languagewala
                  </span>

                  <h2
                    className="fw-7 font-cardo"
                    style={{
                      color: "#ffffff",
                      fontSize: "46px",
                      lineHeight: "1.3",
                      marginBottom: "22px",
                    }}
                  >
                    Why Teachers Choose Languagewala
                  </h2>

                  <p
                    style={{
                      color: "rgba(255,255,255,0.88)",
                      fontSize: "16px",
                      lineHeight: "1.9",
                      maxWidth: "780px",
                      margin: "0 auto 35px",
                    }}
                  >
                    Because teaching is not just about knowledge — it’s also
                    about reaching the right students. Languagewala helps you
                    expand your reach, grow your reputation, and increase your
                    earnings.
                  </p>

                  <div
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "20px",
                      padding: "35px 25px",
                      maxWidth: "780px",
                      margin: "0 auto 35px",
                    }}
                  >
                    <h3
                      className="fw-7 font-cardo"
                      style={{
                        color: "#ffffff",
                        fontSize: "34px",
                        marginBottom: "15px",
                        lineHeight: "1.3",
                      }}
                    >
                      Start Teaching. Start Growing.
                    </h3>

                    <p
                      style={{
                        color: "rgba(255,255,255,0.85)",
                        fontSize: "16px",
                        lineHeight: "1.8",
                        marginBottom: "0",
                      }}
                    >
                      Join Languagewala today and turn your teaching skills
                      into greater opportunities.
                    </p>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}