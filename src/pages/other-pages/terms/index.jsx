import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import React from "react";
import { Link } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Terms || Languagewala",
  description: "Terms and Conditions of Languagewala",
};

export default function TermsPage() {
  return (
    <>
      <MetaComponent meta={metadata} />

      <div id="wrapper">
        <div className="tf-top-bar flex items-center justify-center">
          <p>Find the Right Course at the Right Price</p>
        </div>

        <Header1 />

        <div className="page-title page-title-terms">
          <div className="tf-container">
            <div className="row">
              <div className="col-12">
                <div className="content text-center">
                  <ul className="breadcrumbs flex items-center justify-center gap-10">
                    <li>
                      <Link to={`/`} className="flex">
                        <i className="icon-home" />
                      </Link>
                    </li>

                    <li>
                      <i className="icon-arrow-right" />
                    </li>

                    <li>Terms and Conditions</li>
                  </ul>

                  <h2 className="font-cardo fw-7">
                    Terms &amp; Conditions
                  </h2>

                  <h6>
                    Please read these terms carefully before using Languagewala.
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="main-content pt-0">
          <section className="section-page-terms py-5">
            <div className="tf-container">
              <div className="row justify-content-center">
                <div className="col-xl-9 col-lg-10 col-md-12">
                  <div className="content">

                    <style>{`
  .terms-block{
    margin-bottom:40px;
  }

  .terms-block h2{
    font-size:28px;
    line-height:1.3;
    margin-bottom:18px;
    color:#1d2671;
  }

  .terms-block p{
    font-size:16px;
    line-height:1.9;
    color:#3E4095;
    margin-bottom:12px;
  }

  /* FINAL BULLET FIX */
  .terms-list{
    margin:10px 0 12px 0;
    padding-left:0;
    list-style:none;
  }

  .terms-list li{
    position:relative;
    padding-left:26px;
    font-size:16px;
    line-height:1.9;
    color:#3E4095;
    margin-bottom:8px;
  }

  .terms-list li::before{
    content:"•";
    position:absolute;
    left:0;
    top:0;
    color:#1d2671;
    font-size:22px;
    line-height:1.45;
    font-weight:700;
  }

  @media(max-width:767px){
    .terms-block{
      margin-bottom:28px;
    }

    .terms-block h2{
      font-size:24px;
    }

    .terms-block p,
    .terms-list li{
      font-size:15px;
      line-height:1.8;
    }

    .terms-list li{
      padding-left:22px;
    }

    .terms-list li::before{
      font-size:20px;
    }
  }
`}</style>

                    {/* Introduction */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">Introduction</h2>

                      <p>Welcome to Languagewala.</p>

                      <p>
                        By using our platform, you agree to follow these terms.
                        Please read them carefully before using our services.
                      </p>
                    </div>

                    {/* About */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">About Languagewala</h2>

                      <p>
                        Languagewala is a platform that helps users find and
                        compare language courses from different institutes and
                        tutors.
                      </p>

                      <p>
                        We do not conduct courses directly. We provide
                        information to help users make better decisions.
                      </p>
                    </div>

                    {/* Use of Platform */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">Use of the Platform</h2>

                      <p>
                        You agree to use Languagewala only for lawful purposes.
                      </p>

                      <p>You should not:</p>

                      <ul className="terms-list">
                        <li>Provide false or misleading information</li>
                        <li>
                          Use the platform for any harmful or illegal activity
                        </li>
                        <li>
                          Try to copy, misuse, or damage the platform
                        </li>
                      </ul>
                    </div>

                    {/* Course Information */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">Course Information</h2>

                      <p>
                        We aim to provide accurate and updated information about
                        courses, institutes, and tutors.
                      </p>

                      <p>However:</p>

                      <ul className="terms-list">
                        <li>Course details may change over time</li>
                        <li>
                          We do not guarantee that all information is always
                          complete or error-free
                        </li>
                      </ul>

                      <p>
                        Users should confirm details directly with the institute
                        before enrolling.
                      </p>
                    </div>

                    {/* Third Party */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">
                        Third-Party Institutes and Tutors
                      </h2>

                      <p>
                        Languagewala lists courses from third-party institutes
                        and tutors.
                      </p>

                      <ul className="terms-list">
                        <li>We do not control how institutes operate</li>
                        <li>
                          We are not responsible for the quality of teaching or
                          services
                        </li>
                        <li>
                          Any agreement is between you and the institute
                        </li>
                      </ul>
                    </div>

                    {/* Payments */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">
                        Payments and Enrollments
                      </h2>

                      <p>
                        Languagewala does not handle payments unless clearly
                        stated.
                      </p>

                      <ul className="terms-list">
                        <li>
                          Payments are made directly to the institute or tutor
                        </li>
                        <li>
                          Refunds, cancellations, and policies depend on the
                          institute
                        </li>
                      </ul>

                      <p>
                        Please check their terms before making any payment.
                      </p>
                    </div>

                    {/* User Responsibility */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">User Responsibility</h2>

                      <p>You are responsible for:</p>

                      <ul className="terms-list">
                        <li>
                          Choosing the right course based on your needs
                        </li>
                        <li>
                          Verifying course details before enrolling
                        </li>
                        <li>
                          Communicating clearly with the institute
                        </li>
                      </ul>
                    </div>

                    {/* Reviews */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">
                        Reviews and Feedback
                      </h2>

                      <p>
                        We may show student reviews to help users.
                      </p>

                      <ul className="terms-list">
                        <li>
                          Reviews should be honest and based on real experience
                        </li>
                        <li>
                          We may remove misleading or inappropriate content
                        </li>
                      </ul>
                    </div>

                    {/* IP */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">
                        Intellectual Property
                      </h2>

                      <p>
                        All content on Languagewala, including text, design, and
                        branding, belongs to us unless stated otherwise.
                      </p>

                      <p>
                        You may not copy or use it without permission.
                      </p>
                    </div>

                    {/* Liability */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">
                        Limitation of Liability
                      </h2>

                      <p>
                        Languagewala is not responsible for:
                      </p>

                      <ul className="terms-list">
                        <li>
                          Any loss, damage, or dissatisfaction from a course
                        </li>
                        <li>
                          Issues between users and institutes
                        </li>
                      </ul>

                      <p>
                        We only provide a platform to connect both sides.
                      </p>
                    </div>

                    {/* Changes */}
                    <div className="terms-block">
                      <h2 className="font-outfit fw-5">Changes to Terms</h2>

                      <p>
                        We may update these terms from time to time.
                      </p>

                      <p>
                        Continued use of the platform means you accept the
                        updated terms.
                      </p>
                    </div>

                    {/* Contact */}
                    <div className="terms-block" style={{ marginBottom: 0 }}>
                      <h2 className="font-outfit fw-5">Contact Us</h2>

                      <p>
                        If you have any questions about these terms, you can
                        contact us through our website.
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <Footer1 parentClass="footer has-border-top" />
      </div>
    </>
  );
}