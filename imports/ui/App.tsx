import React, { useState } from 'react';
import { Meteor } from "meteor/meteor";
import RegistrationForm from "./registration/RegistrationForm.svelte";
import MainUi from "./MainUi";
import LoginForm from "./LoginForm";
import type { User } from "../data/users/User";

export const App = () => {
  let [user, setUser] = useState(undefined as User | null | undefined);
  Meteor.userAsync().then(setUser as any);
  let path = window.location.pathname;

  if (path.startsWith("/register")) {
    return <RegistrationForm path={path} />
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
