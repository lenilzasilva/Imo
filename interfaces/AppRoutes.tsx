import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Import das interfaces específicas
import DashboardCorretor from './interfaces/corretor/DashboardCorretor';
import DashboardGerente from './interfaces/gerente/DashboardGerente';
import PainelMarketing from './interfaces/marketing/PainelMarketing';
import Administracao from './interfaces/admin/Administracao';

// Import das páginas existentes
import DashboardPage from './pages/dashboard/DashboardPage';
import LeadsPage from './pages/leads/LeadsPage';
import PropertiesPage from './pages/properties/PropertiesPage';
import CampaignsPage from './pages/campaigns/CampaignsPage';
import AnalyticsPage from './pages/analytics/AnalyticsPage';
import SettingsPage from './pages/settings/SettingsPage';
import LoginPage from './pages/LoginPage';

// Componente para rotas protegidas
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
}

// Componente para roteamento baseado em perfil
function ProfileBasedRoute() {
  const { profile } = useAuth();

  const getDashboardComponent = () => {
    switch (profile?.role) {
      case 'corretor':
        return <DashboardCorretor />;
      case 'gerente':
        return <DashboardGerente />;
      case 'marketing':
        return <PainelMarketing />;
      case 'admin':
        return <Administracao />;
      default:
        return <DashboardPage />; // Fallback
    }
  };

  return getDashboardComponent();
}

// Componente para verificar permissões de rota
function RouteWithPermission({ 
  children, 
  requiredRole 
}: { 
  children: React.ReactNode;
  requiredRole?: string;
}) {
  const { profile } = useAuth();

  if (requiredRole && profile?.role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rota pública */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rotas protegidas */}
          <Route path="/" element={
            <ProtectedRoute>
              <ProfileBasedRoute />
            </ProtectedRoute>
          } />

          {/* Dashboard específico por perfil */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <ProfileBasedRoute />
            </ProtectedRoute>
          } />

          {/* Rotas por perfil específico */}
          <Route path="/corretor" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="corretor">
                <DashboardCorretor />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          <Route path="/gerente" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="gerente">
                <DashboardGerente />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          <Route path="/marketing" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="marketing">
                <PainelMarketing />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="admin">
                <Administracao />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          {/* Rotas compartilhadas (com verificação de permissão) */}
          <Route path="/leads" element={
            <ProtectedRoute>
              <LeadsPage />
            </ProtectedRoute>
          } />

          <Route path="/properties" element={
            <ProtectedRoute>
              <PropertiesPage />
            </ProtectedRoute>
          } />

          <Route path="/campaigns" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="marketing">
                <CampaignsPage />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          <Route path="/analytics" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="gerente">
                <AnalyticsPage />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          <Route path="/settings" element={
            <ProtectedRoute>
              <RouteWithPermission requiredRole="admin">
                <SettingsPage />
              </RouteWithPermission>
            </ProtectedRoute>
          } />

          {/* Rota 404 */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}