// langaugewala/src/components/otherPages/about/About.jsx

import React from "react";

export default function About() {
  return (
    <section className="flat-about">
      <div className="tf-container">
        {/* Content Row */}


<div className="row justify-content-center">
  <div className="col-lg-11">
    <div className="heading-content">
      {/* Tag */}
      <div className="widget box-sub-tag wow fadeInUp mb-20">
        <div className="sub-tag-icon">
          <i className="icon-flash" />
        </div>

        <div className="sub-tag-title">
          <p>About Us</p>
        </div>
      </div>

      {/* Heading */}
      <h2 className="font-cardo wow fadeInUp mb-30">Who We Are</h2>

      {/* Paragraphs */}
      <p className="about-desc wow fadeInUp mb-20">
        Languagewala is a platform that helps you find the right language course in one place.
We list courses from trusted institutes and tutors so you can compare options and choose what fits your goals, budget, and learning style.

      </p>
    </div>
  </div>

  {/* Card Section */}
  <div className="col-lg-11 mt-4">
    <div className="content-left">
      <div
        className="rounded-4 wow fadeInUp"
      >
        <h4 className="font-cardo mb-20">What We Do</h4>

        <p className="about-desc mb-20">
          Finding the right course can be confusing. Too many options, not enough clarity.
          Languagewala makes it simple.
        </p>

        <p className="about-desc mb-0">
          You can explore different courses, compare them easily, and choose with confidence.
          <ul>
            <li>●	Compare courses from multiple institutes</li>
            <li>●	Check fees, location, and learning mode</li>
            <li>●	Read real student feedback</li>
            <li>●	See clear course details before you decide</li>
          </ul>
        </p>

        <p className="about-desc mb-20">
          We bring all important information into one place so you do not have to rely only on ads or promises.
        </p>
      </div>
    </div>
  </div>
</div>

        {/* KEEP ORIGINAL IMAGE LAYOUT EXACTLY SAME */}
        <div className="row">
          <div className="col-lg-12">
            <div className="inner">
              <div className="about-item item-1 wow fadeInUp">
                <img
                  className="lazyload"
                  data-src="/images/section/about_9.svg"
                  alt=""
                  width={895}
                  height={520}
                  src="/images/section/about_9.svg"
                />
              </div>

              <div className="about-item item-2 wow fadeInUp">
                <img
                  className="lazyload"
                  data-src="/images/section/about_10.svg"
                  alt=""
                  width={893}
                  height={1100}
                  src="/images/section/about_10.svg"
                />
              </div>

              <div className="about-item item-3 wow fadeInUp">
                <img
                  className="lazyload"
                  alt=""
                  src="/images/page-title/page_title_home2-1.svg"
                  width="591"
                  height="680"
                />
              </div>

              <div className="about-item item-4 wow fadeInUp">
                <img
                  className="lazyload"
                  data-src="/images/courses/courses_04.svg"
                  alt=""
                  width={520}
                  height={380}
                  src="/images/courses/courses_04.svg"
                />
              </div>

              <div className="about-item item-5 wow fadeInUp">
                <img
                  className="lazyload"
                  data-src="/images/section/about_1.svg"
                  alt=""
                  width={681}
                  height={681}
                  src="/images/section/about_1.svg"
                />
              </div>

              <div className="about-item item-6 wow fadeInUp">
                <img
                  className="lazyload"
                  data-src="/images/courses/course_01.svg"
                  alt=""
                  width={520}
                  height={380}
                  src="/images/courses/course_01.svg"
                />
              </div>

              <div className="about-item item-7 wow fadeInUp">
                <p>
                  “Be open to new ideas and approaches. Develop your
                  problem-solving skills.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}