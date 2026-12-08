import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { AboutPage } from './pages/AboutPage';
import { CarePage } from './pages/CarePage';
import { CollectionPage, CollectionsPage } from './pages/CollectionPages';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';
import { DepartmentPage, NewArrivalsPage, ShopPage } from './pages/ShopPages';
import { WishlistPage } from './pages/WishlistPage';

export function App() {
  return (
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="new" element={<NewArrivalsPage />} />
              <Route path="women" element={<DepartmentPage key="women" department="women" />} />
              <Route path="men" element={<DepartmentPage key="men" department="men" />} />
              <Route path="kids" element={<DepartmentPage key="kids" department="kids" />} />
              <Route path="shop" element={<ShopPage />} />
              <Route path="collections" element={<CollectionsPage />} />
              <Route path="collections/:slug" element={<CollectionPage />} />
              <Route path="product/:slug" element={<ProductPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="care" element={<CarePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </WishlistProvider>
    </ToastProvider>
  );
}
