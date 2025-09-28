import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/common/Navbar.jsx";
import Footer from "./Components/common/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import LoginPage from "./Components/auth/LoginPage.jsx";
import SignupPage from "./Components/auth/SignupPage.jsx";
import Dashboard from "./Components/admin/Dashboard.jsx";
import ProductList from "./Components/products/ProductList.jsx";
import AddProduct from "./Components/products/AddProduct.jsx";
import UpdateProduct from "./Components/products/UpdateProduct.jsx";
import UserList from "./Components/users/UserList.jsx";
import UserForm from "./Components/users/UserForm.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/add" element={<AddProduct />} />
          <Route path="/products/update/:id" element={<UpdateProduct />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/users/add" element={<UserForm />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
