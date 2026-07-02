import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

// Pages d'authentification (à garder pour Keycloak plus tard)
import { SignInPage } from '@/pages/auth/SignInPage'
import { SignUpPage } from '@/pages/auth/SignUpPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'

// Tes nouvelles pages EspritEvent
import WelcomePage from '@/pages/WelcomePage'
import EventsPage from '@/pages/events/EventsPage'

// Pages utilitaires de la template (optionnel)
import { SettingsPage } from '@/pages/settings/SettingsPage'
import { HelpPage } from '@/pages/help/HelpPage'
import { ComponentsPage } from '@/pages/components/ComponentsPage'

export default function App() {
  return (
    <Routes>
      {/* 1. Routes Authentification — Sans Sidebar */}
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* 2. Routes de l'application — Avec Sidebar (Layout) */}
      <Route element={<Layout />}>
        {/* Redirection automatique de la racine "/" vers "/welcome" */}
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        
        {/* Page d'accueil personnalisée */}
        <Route path="/welcome" element={<WelcomePage />} />
        
        {/* Ta page de gestion des événements */}
        <Route path="/events" element={<EventsPage />} />

        {/* Routes secondaires (tu peux créer les pages plus tard) */}
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/components" element={<ComponentsPage />} />

        {/* Sécurité : Si l'utilisateur tape une URL qui n'existe pas, retour au Welcome */}
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Route>
    </Routes>
  )
}
