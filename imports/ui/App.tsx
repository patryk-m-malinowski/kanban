import RegistrationForm from "./registration/RegistrationForm";
import MainUi from "./MainUi";
import LoginForm from "./LoginForm";
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { BrowserRouter, Routes, Route } from 'react-router';
import PrivacyPolicy from './PrivacyPolicy';
import React from "react";

export const App = () => {

  return (
    <CommonDialogs>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<RegistrationForm />} />
          <Route path="/" element={<LoginForm />} />
          <Route path="/app/*" element={<MainUi />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </BrowserRouter>
    </CommonDialogs>);
};
