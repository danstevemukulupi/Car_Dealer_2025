import React from "react";
import ReactDOM from "react-dom/client";
import "../node_modules/font-awesome/css/font-awesome.min.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

import {
  Home, 
  Car,
  Cars,
  AboutPage,
  ContactPage,
  Cart,
  Login,
  Register,
  Checkout,
  PageNotFound,
} from "./pages";
import ScrollTop from "./components/ScrollTop";
import { Toaster } from "react-hot-toast";


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   <ScrollTop>
    <Provider  store={store}>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/car" element={<Cars />} />
        <Route path="/car/:id" element={<Car />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/contact" element={<ContactPage />}/>
        <Route path="cart" element={<Cart />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/checkout" element={<Checkout />}/>
        <Route path="*" element={<PageNotFound />}/>
        <Route path="/car/*" element={<PageNotFound />}/>
      </Routes>
    </Provider>
   </ScrollTop>
   <Toaster />
  </BrowserRouter>
);

