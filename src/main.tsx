import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import App from './App'
import ProductDetails from './ProductDetails'
import TradeForm from './TradeForm'
import OffersList from './OffersList'
import OfferDetails from './OfferDetails'
import SellerFeed from './SellerFeed'
import SellerResponse from './SellerResponse'
import AdminDashboard from './AdminDashboard' // <--- Импорт
import BottomNav from './BottomNav'
import { OffersProvider } from './store/OffersContext'
import './index.css'

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); document.body.scrollTo(0, 0); }, [pathname]);
  return null;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <OffersProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/trade/:id" element={<TradeForm />} />
          <Route path="/offers" element={<OffersList />} />
          <Route path="/offers/:id" element={<OfferDetails />} />
          <Route path="/seller" element={<SellerFeed />} />
          <Route path="/seller/respond/:offerId" element={<SellerResponse />} />
          <Route path="/admin" element={<AdminDashboard />} /> {/* <--- Маршрут */}
        </Routes>
        <BottomNav />
      </BrowserRouter>
    </OffersProvider>
  </React.StrictMode>,
)