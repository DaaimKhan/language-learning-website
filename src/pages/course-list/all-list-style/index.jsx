// import CourseList6 from "@/components/course-list/CourseList6";

import PageTitle2 from "@/components/course-list/PageTitle2";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import React from "react";

import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title:
    "All List Style || UpSkill - Education Online Courses LMS Reactjs Template",
  description: "UpSkill - Education Online Courses LMS Reactjs Template",
};
export default function AllListStylePage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div id="wrapper">
        <div className="tf-top-bar flex items-center justify-center">
          <p>Find the Right Course at the Right Price</p>
        </div>

        <Header1 />
        <PageTitle2 parentClass="page-title style-2 has-tags-bg-white" />

        {/* <CourseList6 /> */}

        <Footer1 parentClass="footer has-border-top" />
      </div>
    </>
  );
}
