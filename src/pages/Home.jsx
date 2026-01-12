import React from "react";
import Banner from "../components/banner/Banner";
import PromoBanner from "../components/promoBanner/PromoBanner";
import Products from "../components/products/Products";
import OurBlog from "../components/OurBlog/OurBlog";
import Testimonials from "../components/testimonials/Testimonials";
import GrowSection from "../components/growSection/GrowSection";

const Home = () => {
  return (
    <>
      <Banner />
      <PromoBanner/>
      <Products/>
      <OurBlog/>
      <Testimonials/>
      <GrowSection/>
    </>
  );
};

export default Home;
