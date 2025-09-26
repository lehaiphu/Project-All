import React from "react";
import { Routes,Route,Link } from "react-router-dom";
import Home from "./Home";
import Wishlist from "../pages/wishlist/Wishlist";
import ProductPage from "../pages/products/ProductPage";
import ProductDetail from "../pages/detail/ProductDetail";
import ShoppingCart from "../pages/cart/ShoppingCart";
import Checkout from "../pages/checkout/checkout";
import ProductList from "../admin/product/list";
import QuickView from "../pages/home/QuickView";
import Header from "./Header";
import Nav from "./Nav";
import NewsLetter from "./NewsLetter";
import Footer from "./Footer";
import HotDeals from "../pages/home/HotDeals";

const Main = ()=>(
    <main>
      <div>
        <Header/>
        <Nav/>
        {<QuickView />}
        <Home/>  
        {/* { <NewsLetter/> } */}
        { <HotDeals/> }

        <Footer/>
      </div>
    </main>
)
export default Main