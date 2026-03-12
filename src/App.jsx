import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import ScrollToTop from './components/common/ScrollToTop';
import { HomeSkeleton } from './SkeletonLoader';

// Route-level code splitting using React.lazy
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Tools = lazy(() => import('./pages/Tools'));
const ToolGenerator = lazy(() => import('./pages/ToolGenerator'));
const NotFound = lazy(() => import('./pages/NotFound'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminPlans = lazy(() => import('./pages/admin/AdminPlans'));
const AdminStatistics = lazy(() => import('./pages/admin/AdminStatistics'));
const AdminContacts = lazy(() => import('./pages/admin/AdminContacts'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <Routes>
          {/* Main Site Routes (with Navbar + Footer) */}
          <Route path="/" element={<Layout />}>
            <Route index element={
              <Suspense fallback={<HomeSkeleton />}>
                <Home />
              </Suspense>
            } />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="tools" element={<Tools />} />
            <Route path="tools/:toolId" element={<ToolGenerator />} />
            {/* other routes */}
            <Route path="/*" element={<NotFound />} />
          </Route>

          {/* Admin Routes (no Navbar/Footer — standalone layout) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="plans" element={<AdminPlans />} />
            <Route path="statistics" element={<AdminStatistics />} />
            <Route path="contacts" element={<AdminContacts />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;