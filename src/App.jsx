import React from "react";
import { Route, Routes } from 'react-router-dom'
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Navbar from "./Components/Navbar.jsx";
import Home from "./pages/Home/Home.jsx";
import Recipes from "./Components/Recipes/Recipes.jsx";
import Product from "./pages/products/product.jsx";
import SingleProduct from "./pages/products/singleProduct.jsx";
import SingleRecipe from "./Components/SingleRecipe/SingleRecipe.jsx";
function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path='/product' element={<Product/>}/>
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path='/recipes/:id' element={<SingleRecipe/>} />
      </Routes>
    </div>
  );
}
export default App;