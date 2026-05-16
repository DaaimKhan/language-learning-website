import CourseList2 from "@/components/course-list/CourseList2";
import PageTitle from "@/components/course-list/PageTitle";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import React from "react";

import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title:
    "Course Grid Modern || UpSkill - Education Online Courses LMS Reactjs Template",
  description: "UpSkill - Education Online Courses LMS Reactjs Template",
};
export default function CourseGridModernPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div id="wrapper">
        <div className="tf-top-bar flex items-center justify-center">
          <p>Find the Right Course at the Right Price</p>
        </div>

        <Header1 />
        <PageTitle parentClass="page-title style-3 has-tags-bg-sky" />

        <CourseList2 />

        <Footer1 parentClass="footer has-border-top" />
      </div>
    </>
  );
}
