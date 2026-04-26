import React, { useState } from 'react';
import { Meteor } from "meteor/meteor";
import RegistrationForm from "./registration/RegistrationForm";
import MainUi from "./MainUi";
import LoginForm from "./LoginForm";
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { useTracker } from 'meteor/react-meteor-data';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router';

export const App = () => {
  let user = useTracker(() => Meteor.user());

  const render = () => {
    return <BrowserRouter>
      <Routes>
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/" element={<LoginForm />} />
        <Route path="/app/*" element={<MainUi />} />
      </Routes>
    </BrowserRouter>;
  };

  return <CommonDialogs>{render()}</CommonDialogs>

};
