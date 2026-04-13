import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/client/Home';
import Products from './pages/client/Products';
import ProductDetails from './pages/client/ProductDetails';
import Category from './pages/client/Category';
import Cart from './pages/client/Cart';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import GlobalLoginPopup from './components/GlobalLoginPopup';

// Admin imports
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AddProduct from './pages/admin/AddProduct';
import ManageProducts from './pages/admin/ManageProducts';
import Orders from './pages/admin/Orders';

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <GlobalLoginPopup />
          <Router>
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute requireAdmin={true}><AdminLayout><Dashboard /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/add" element={<ProtectedRoute requireAdmin={true}><AdminLayout><AddProduct /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/manage" element={<ProtectedRoute requireAdmin={true}><AdminLayout><ManageProducts /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute requireAdmin={true}><AdminLayout><Orders /></AdminLayout></ProtectedRoute>} />

            {/* Client Routes */}
            <Route path="/*" element={
              <div className="app">
                <Navbar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/category/:categoryName" element={<Category />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Routes>
                </main>
              </div>
            } />
          </Routes>
        </Router>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
