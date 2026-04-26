import React, { useState } from 'react';
import { Meteor } from "meteor/meteor";
import RegistrationForm from "./registration/RegistrationForm";
import MainUi from "./MainUi";
import LoginForm from "./LoginForm";
import { CommonDialogs } from './util/dialog/CommonDialogs';
import { useTracker } from 'meteor/react-meteor-data';

export const App = () => {
  let user = useTracker(() => Meteor.user());

  let path = window.location.pathname;
  const render = () => {
    if (path.startsWith("/register")) {
      return <RegistrationForm />
    } else
      if (user === undefined) {
        return (<>
          <p>
            Please wait while the application is loading. This may take a minute or
            two...
          </p>
          <img src="/icons/animated-loading.gif" alt="Loading..." />
        </>);
      } else if (user === null) {
        return <LoginForm />;
      } else {
        return <MainUi />;
      }
  };

  return <CommonDialogs>{render()}</CommonDialogs>

};
