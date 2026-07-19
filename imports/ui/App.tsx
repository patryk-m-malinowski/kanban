import React from 'react';
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Header } from './header/Header';
import LoginForm from "./LoginForm";
import MainUi from "./MainUi";
import PrivacyPolicy from './PrivacyPolicy';
import RegistrationForm from "./registration/RegistrationForm";
import { ThemeContextProvider } from './ThemeContext';
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { HeaderApiProvider } from './header/HeaderApiProvider';

export const App = () => {
  const user = useTracker(() => Meteor.user());

  let username = user?.username ?? "Spectator";

  return (
    <ThemeContextProvider>
      <HeaderApiProvider>
        <CommonDialogs>
          <div className="com-patrykmalinowski-avocado-web-app flex flex-col h-screen w-screen">
            <BrowserRouter>
              <Header username={username} />
              <Routes>
                <Route path="/register" element={<RegistrationForm />} />
                <Route path="/" element={<LoginForm />} />
                <Route path="/app/*" element={<MainUi />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              </Routes>
            </BrowserRouter >
            <div id="window-portal"></div>
          </div>
        </CommonDialogs>
      </HeaderApiProvider>
    </ThemeContextProvider >
  );
};
