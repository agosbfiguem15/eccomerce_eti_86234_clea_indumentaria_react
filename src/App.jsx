import './App.css'
import About from './pages/about/About'
import Contact from './pages/contact/Contact'
import Home from './pages/home/Home'
import AdminUsers from './pages/admin/users/AdminUsers'
import AdminProduct from './pages/admin/products/AdminProduct'
import { Route, Routes } from 'react-router'
import Products from './pages/admin/products/Products'
import ProductDetail from './pages/product-detail/ProductDetail'
import Admin from './pages/admin/panel-administrador/Admin'
import Register from './pages/register/Register'
import Layout from './layout/Layout'
import Login from './pages/login/Login'
import AdminGuard from './services/guard/AdminGuard'
import Payment from './pages/payment/Payment'

export default function App() {

  return (
    <>
      <main className="main-container">
        <Routes>

          <Route path="/login" element={<Login />} />

          <Route element={<Layout />} >
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<AdminGuard />}>
              <Route index element={<Admin />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="products" element={<AdminProduct />} />
            </Route>
            <Route path="/products" element={<Products />} />
            <Route path="/products/products-detail/:id" element={<ProductDetail />} />
            <Route path="/payment/:status/:id" element={<Payment />} />

            <Route path="/*" element={<h1 className="not-found">404 - Página no encontrada</h1>} />
          </Route>
        </Routes>
      </main>

    </>
  )
}
