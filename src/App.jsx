import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'
import Account from './pages/Account.jsx'
import Orders from './pages/Orders.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import FAQ from './pages/FAQ.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/katalog" element={<Catalog />} />
        <Route path="/mahsulot/:slug" element={<Product />} />
        <Route path="/savat" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/buyurtma/tayyor" element={<OrderSuccess />} />
        <Route path="/hisob" element={<Account />} />
        <Route path="/buyurtmalar" element={<Orders />} />
        <Route path="/haqida" element={<About />} />
        <Route path="/aloqa" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/maxfiylik" element={<Privacy />} />
        <Route path="/shartlar" element={<Terms />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
