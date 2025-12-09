import React from "react";

import MainContent from "./MainContent";
import Footer from "./Components/Footer";
import Index from "./Components/index";
import Header from "./Components/Header";
import "./index.css";
export default function App() {
  return (
    <>
      <div className="container">
        <Header />
        <MainContent />

        <Index />
        <Footer />
      </div>
    </>
  );
}
