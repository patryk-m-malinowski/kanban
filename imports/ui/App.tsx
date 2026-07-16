import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import LoginForm from "./LoginForm";
import MainUi from "./MainUi";
import PrivacyPolicy from './PrivacyPolicy';
import RegistrationForm from "./registration/RegistrationForm";
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { ThemeContextProvider } from './ThemeContext';

export const App = () => {
  return (
    <ThemeContextProvider>
      <CommonDialogs>
        <BrowserRouter>
          <Routes>
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/" element={<LoginForm />} />
            <Route path="/app/*" element={<MainUi />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </BrowserRouter>
      </CommonDialogs>
    </ThemeContextProvider>
  );
};
