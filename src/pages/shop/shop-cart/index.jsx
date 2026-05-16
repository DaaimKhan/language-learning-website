import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import PageTitle from "@/components/shop/PageTitle";
import ShopCart from "@/components/shop/ShopCart";

import React from "react";

import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title: "Shop Cart || UpSkill - Education Online Courses LMS Reactjs Template",
  description: "UpSkill - Education Online Courses LMS Reactjs Template",
};
export default function ShopCartPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div id="wrapper">
        <div className="tf-top-bar flex items-center justify-center">
          <p>Find the Right Course at the Right Price</p>
        </div>

        <Header1 />
        <PageTitle />
        <ShopCart />
        <Footer1 parentClass="footer has-border-top" />
      </div>
    </>
  );
}
