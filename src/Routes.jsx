import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TextCaptureDashboard from './pages/text-capture-dashboard';
import ShorthandDictionary from './pages/shorthand-dictionary';
import SettingsScreen from './pages/settings-screen';
import LoginScreen from './pages/login-screen';
import RegistrationScreen from './pages/registration-screen';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<TextCaptureDashboard />} />
        <Route path="/text-capture-dashboard" element={<TextCaptureDashboard />} />
        <Route path="/shorthand-dictionary" element={<ShorthandDictionary />} />
        <Route path="/settings-screen" element={<SettingsScreen />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/registration-screen" element={<RegistrationScreen />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;