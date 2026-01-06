import React from "react";
import Hero from "./Pages/Hero";
import Banner from "./Pages/Banner";
import Banner2 from "./Pages/Banner2";
import Content from "./Pages/Content";
import Rating from "./Pages/Rating";
import Content2 from "./Pages/Content2";
import Blog2 from "./Pages/Blog2";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero />
      <Banner />
      <Banner2 />
      <Content />
      <Rating />
      <Content2 />
      <Blog2 />
      <Footer/>
    </div>
  );
};

export default Home;
