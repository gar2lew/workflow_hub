import { useAppStore } from './stores/appStore';
import LandingPage from './components/landing/LandingPage';
import AuthScreen from './components/auth/AuthScreen';
import AppShell from './components/layout/AppShell';

export default function App() {
  const currentView = useAppStore((s) => s.currentView);

  if (currentView === 'landing') {
    return <LandingPage />;
  }

  if (currentView === 'auth') {
    return <AuthScreen />;
  }

  return <AppShell />;
}
