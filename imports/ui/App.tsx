import React, { useCallback, useEffect, useRef } from 'react';
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { BrowserRouter, Route, Routes } from 'react-router';
import Introduction from './Introduction';
import { Header } from './header/Header';
import LoginForm from "./LoginForm";
import MainUi from "./MainUi";
import PrivacyPolicy from './PrivacyPolicy';
import RegistrationForm from "./registration/RegistrationForm";
import { ThemeApiProvider } from './ThemeApiProvider';
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { HeaderApiProvider } from './header/HeaderApiProvider';
import { OfflineDetector } from './OfflineDetector';
import { MeteorErrorDlg, MeteorErrorDlgApi } from './util/dialog/MeteorErrorDlg';
import { MethodCallsMonitor } from '../client/MethodCallsState';

export const App = () => {
  let user = useTracker(() => Meteor.user());
  let errorDlgRef = useRef<MeteorErrorDlgApi>(null as any);

  let username = user?.username ?? "Spectator";

  let errorHandler = useCallback(function errorHandler(evt: PromiseRejectionEvent) {
    errorDlgRef.current!.open(evt.reason ?? "Unknown error");
  }, []);

  useEffect(() => {
    window.addEventListener("unhandledrejection", errorHandler);
    return () => window.removeEventListener("unhandledrejection", errorHandler);
  }, [])

  return (
    <MethodCallsMonitor offlineTimeout={3000}>
      <OfflineDetector>
        <ThemeApiProvider>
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
                    <Route path="/introduction" element={<Introduction />} />
                    <Route path="*" element={<div>Page not found</div>} />
                  </Routes>
                </BrowserRouter >
                <div id="window-portal"></div>
                <MeteorErrorDlg myRef={errorDlgRef} />
              </div>
            </CommonDialogs>
          </HeaderApiProvider>
        </ThemeApiProvider >
      </OfflineDetector>
    </MethodCallsMonitor>
  );
};
