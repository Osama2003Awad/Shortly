import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Home from "../pages/Home/Home";
import Pricing from "../pages/Pricing/Pricing";
import Posts from "../pages/Posts/Posts";
import Users from "../pages/Users/Users";
import Dashboard from "../pages/Dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";
import Unauthorized from "../pages/Unauthorized/Unauthorized";
import Login from "../pages/Login/Login";
import AdminCRM from "../pages/AdminCRM/AdminCRM";
import Upload from "../pages/Upload/Upload";
import Product from "../pages/Product/Product";

function RequireAuth({ children }) {
  const { role, loading } = useAuth();

  if (loading) {
    return null; 
  }

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function RequireRole({ children, allowedRoles }) {
  const { role, loading } = useAuth();

  
  if (loading) {
    return null;
  }

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

export default function AppRoutes({ pricingLinks }) {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/home" element={
          <RequireAuth>
            <Home pricingLinks={pricingLinks} />
          </RequireAuth>
        }/>

      <Route path="/pricing" element={
          <RequireAuth>
            <Pricing pricingLinks={pricingLinks} />
          </RequireAuth>
        }/>

      <Route path="/posts" element={
          <RequireRole allowedRoles={["Admin", "User"]}>
            <Posts />
          </RequireRole>
        }/>

      <Route path="/product" element={
          <RequireRole allowedRoles={["Admin", "User"]}>
            <Product />
          </RequireRole>
        }/>

      <Route path="/dashboard" element={
          <RequireRole allowedRoles={["Admin", "User"]}>
            <Dashboard />
          </RequireRole>
        }/>

      <Route path="/users" element={
          <RequireRole allowedRoles={["Admin"]}>
            <Users />
          </RequireRole>
        }/>

      <Route path="/admin/crm" element={
          <RequireRole allowedRoles={["Admin"]}>
            <AdminCRM />
          </RequireRole>
        }/>

      <Route path="/upload" element={
          <RequireRole allowedRoles={["Admin", "User"]}>
            <Upload />
          </RequireRole>
        }/>

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}