import React from "react";
import Banner from "./components/Banner";
import About from "./components/About";
import Products from "./components/Products";
import Contact from "./components/Contact";
import './App.css';

function App() {
  return (
    <div className="App">
      <Banner />
      <About />
      <Products />
      <Contact />
    </div>
  );
}

export default App;
