import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { AdminLayout } from './layout/AdminLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Reports } from './pages/Reports';
import { Revenue } from './pages/Revenue';
import { OrderList } from './modules/orders/OrderList';
import { OrderDetail } from './modules/orders/OrderDetail';
import { OrderForm } from './modules/orders/OrderForm';
import { OrderItemList } from './modules/orders/OrderItemList';
import { ProductList } from './modules/products/ProductList';
import { ProductDetail } from './modules/products/ProductDetail';
import { ProductForm } from './modules/products/ProductForm';
import { CategoryList } from './modules/categories/CategoryList';
import { CategoryForm } from './modules/categories/CategoryForm';
import { CustomerList } from './modules/customers/CustomerList';
import { CustomerForm } from './modules/customers/CustomerForm';
import { CustomerDetail } from './modules/customers/CustomerDetail';
import { ReviewList } from './modules/reviews/ReviewList';
import { PromotionList } from './modules/promotions/PromotionList';
import { StoreList } from './modules/stores/StoreList';
import { ToastProvider } from './components/common/ToastProvider';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Routes>
            {/* Public Route - Login */}
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Dashboard />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Dashboard />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <OrderList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:orderId"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <OrderDetail />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/new"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <OrderForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:orderId/edit"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <OrderForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/order-items"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <OrderItemList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/products"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProductList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/new"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProductForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/:productId"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProductDetail />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/:productId/edit"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProductForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/categories"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CategoryList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/categories/new"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CategoryForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/categories/:categoryId/edit"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CategoryForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CustomerList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers/new"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CustomerForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers/:customerId/edit"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CustomerForm />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers/:customerId"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <CustomerDetail />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/reviews"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ReviewList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/promotions"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <PromotionList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/stores"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <StoreList />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Reports />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/revenue"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Revenue />
                  </AdminLayout>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
};
