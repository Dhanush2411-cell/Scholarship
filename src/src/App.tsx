import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ScholarshipProvider } from "./contexts/ScholarshipContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthFormUpdated } from "../components/auth-form-updated";
import { Layout } from "../components/Layout";
import { Dashboard } from "../pages/Dashboard";
import { SearchPage } from "../pages/SearchPage";
import { ApplicationsPage } from "../pages/ApplicationsPage";
import { ProfilePage } from "../pages/ProfilePage";
import { ScholarshipDetailPage } from "../pages/ScholarshipDetailPage";
import { ApplicationDetailPage } from "../pages/ApplicationDetailPage";
import { SettingsPage } from "../pages/SettingsPage";
import { NotificationsPage } from "../pages/NotificationsPage";
import { Toaster } from "../components/ui/sonner";

function PrivateRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" />
  );
}

function AppRoutes() {
  const { isAuthenticated, isInitialized } = useAuth();

  // Show loading state while checking auth
  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthFormUpdated />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/search"
        element={
          <PrivateRoute>
            <Layout>
              <SearchPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <PrivateRoute>
            <Layout>
              <ApplicationsPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Layout>
              <ProfilePage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/scholarship/:id"
        element={
          <PrivateRoute>
            <Layout>
              <ScholarshipDetailPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/application/:id"
        element={
          <PrivateRoute>
            <Layout>
              <ApplicationDetailPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Layout>
              <SettingsPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <PrivateRoute>
            <Layout>
              <NotificationsPage />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route 
        path="/" 
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } 
      />
      <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <ScholarshipProvider>
            <AppRoutes />
            <Toaster />
          </ScholarshipProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
