"use client";
import React from "react";
import "./page.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FilterSection from "./components/FilterSection/FilterSection";
import Sidebar from "./components/Sidebar/Sidebar";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";

export default function Home() {
  // JS functions for toggle
  const toggleFilters = () => {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("hidden");
  };

  const toggleFilterSection = (e) => {
    const header = e.currentTarget;
    const options = header.nextElementSibling;
    options.classList.toggle("hidden");
    const arrow = header.querySelector("span");
    arrow.textContent = options.classList.contains("hidden") ? "▶" : "▼";
  };

  const toggleMenu = () => {
    const nav = document.getElementById("mainNav");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  };

  return (
    <div>
      <Header toggleMenu={toggleMenu} />
      <Hero />
      <FilterSection toggleFilters={toggleFilters} />
      
      <div className="main-content">
        <Sidebar toggleFilterSection={toggleFilterSection} />
        <ProductGrid />
      </div>

      <Footer />
    </div>
  );
}