import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';

import PublicLayout from './components/layout/PublicLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import QuotePage from './pages/QuotePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';

import DashboardLayout from './components/dashboard/DashboardLayout.jsx';
import ProtectedRoute from './components/dashboard/shared/ProtectedRoute.jsx';
import RoleGuard from './components/dashboard/shared/RoleGuard.jsx';
import OverviewPage from './pages/dashboard/OverviewPage.jsx';
import QuotesPage from './pages/dashboard/QuotesPage.jsx';
import OrdersPage from './pages/dashboard/OrdersPage.jsx';
import CatalogPage from './pages/dashboard/CatalogPage.jsx';
import UsersPage from './pages/dashboard/UsersPage.jsx';
import MyQuotesPage from './pages/dashboard/MyQuotesPage.jsx';
import MyOrdersPage from './pages/dashboard/MyOrdersPage.jsx';
import MessagesPage from './pages/dashboard/MessagesPage.jsx';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public marketing site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Role-based dashboard, requires authentication */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OverviewPage />} />
          <Route
            path="quotes"
            element={
              <RoleGuard allow={['admin', 'agent']}>
                <QuotesPage />
              </RoleGuard>
            }
          />
          <Route
            path="orders"
            element={
              <RoleGuard allow={['admin', 'agent']}>
                <OrdersPage />
              </RoleGuard>
            }
          />
          <Route
            path="products"
            element={
              <RoleGuard allow={['admin']}>
                <CatalogPage />
              </RoleGuard>
            }
          />
          <Route
            path="users"
            element={
              <RoleGuard allow={['admin']}>
                <UsersPage />
              </RoleGuard>
            }
          />
          <Route
            path="my-quotes"
            element={
              <RoleGuard allow={['buyer']}>
                <MyQuotesPage />
              </RoleGuard>
            }
          />
          <Route
            path="my-orders"
            element={
              <RoleGuard allow={['buyer']}>
                <MyOrdersPage />
              </RoleGuard>
            }
          />
          <Route
            path="messages"
            element={
              <RoleGuard allow={['agent', 'buyer']}>
                <MessagesPage />
              </RoleGuard>
            }
          />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
