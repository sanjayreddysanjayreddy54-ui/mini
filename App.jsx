import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AssistantProvider } from "./context/AssistantContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { NotificationProvider } from "./context/NotificationContext";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import DatasetsPage from "./pages/DatasetsPage";
import DatasetProfilePage from "./pages/DatasetProfilePage";
import DatasetPreviewPage from "./pages/DatasetPreviewPage";
import DatasetViewPage from "./pages/DatasetViewPage";
import DatasetDashboardPage from "./pages/DatasetDashboardPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { useHealthCheck } from "./hooks/useHealthCheck";

function AppContent() {
  const { data, loading, error, refetch } = useHealthCheck();
  const isConnected = !loading && !error && data?.status === "healthy";

  return (
    <MainLayout isConnected={isConnected} loading={loading} version={data?.version}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              healthData={data}
              loading={loading}
              error={error}
              onRefetch={refetch}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/datasets"
          element={
            <ProtectedRoute>
              <DatasetsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/datasets/:id/profile"
          element={
            <ProtectedRoute>
              <DatasetProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/datasets/:id/preview"
          element={
            <ProtectedRoute>
              <DatasetPreviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/datasets/:id/view"
          element={
            <ProtectedRoute>
              <DatasetViewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/datasets/:id/dashboard"
          element={
            <ProtectedRoute>
              <DatasetDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AuthProvider>
            <NotificationProvider>
              <AssistantProvider>
                <AppContent />
              </AssistantProvider>
            </NotificationProvider>
          </AuthProvider>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
