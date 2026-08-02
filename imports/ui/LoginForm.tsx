import { Meteor } from "meteor/meteor";
import React, { useEffect, useState } from "react";
import { useTracker } from "meteor/react-meteor-data";
import { Link, useNavigate } from "react-router";
import { StackLayout, StackPage } from "./util/StackLayout";
import { CentralBox } from "./util/CentralBox";
import PasswordEditor from "./util/PasswordEditor";
import { getPomidorUser } from "../db/users/PomidorUsers";

export function LoginForm() {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState<string | null>(null);
  let currentUser = useTracker(() => getPomidorUser());
  let [loginMethod, setLoginMethod] = useState<"continue" | "user" | "spectator">("continue");
  let navigate = useNavigate();

  const navigateToApp = () => navigate("/app/" + (window.localStorage.getItem("pomidor.selectedPage") ?? "tasks"));

  useEffect(() => {
    setLoginMethod(currentUser ? "continue" : "user");
  }, [currentUser?._id]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    let loginError = await new Promise((resolve) => {
      Meteor.loginWithPassword({ username }, password, (error) => {
        if (error) {
          resolve(error);
        } else {
          navigateToApp();
          resolve(null);
        }
      });
    });

    if (loginError) {
      setErrorMessage("invalid-username-password");
    }
  }



  const renderUserLogin = () => {
    return <form className="com-patrykmalinowski-pomidor-form" onSubmit={onSubmit} action="/" method="POST">
      <label>
        Username:
        <input type="text" name="username" autoComplete="username" value={username} required onChange={evt => setUsername(evt.target.value)} />
      </label>
      <label>
        Password:
        <PasswordEditor name="password" autoComplete="current-password" value={password} required onChange={evt => setPassword(evt.target.value)} />
      </label>
      <StackLayout selection={errorMessage}>
        <StackPage id="invalid-username-password">
          <p className="com-patrykmalinowski-avocado-error-message">
            The account matching the username and password does not exist.
            Please make sure you've entered the details correctly.
          </p>
        </StackPage>
        <StackPage id="unknown-error">
          <p className="com-patrykmalinowski-avocado-error-message">An unknown error occurred. Please try again later.</p>
        </StackPage>
      </StackLayout>
      <button className="justify-center" type="submit">Log In</button>
      <button type="button" className="com-patrykmalinowski-avocado-button-extra justify-center" onClick={() => navigate("/register")}> Create Account</button>
    </form>;
  };

  const renderSpectatorLogin = () => {
    const onSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      Meteor.logout(() => navigateToApp());
    }
    return <div className="flex flex-col gap-2">
      <p>You will be able to view the data but you won't be able to make any changes.
        If you want to make changes, please create an account (no personal information required).</p>
      <button onClick={onSubmit} className="justify-center">Log In</button>
    </div>;
  };

  return (
    <CentralBox>
      <div className="flex flex-col items-stretch gap-2">
        <h2 className="text-center font-bold">Welcome to Pomidor!</h2>
        <p className="text-amber-400">Note: This application is still in beta stage. Some things may not work as expected.</p>
        <p>New here? Read the <Link to="/introduction">introduction</Link>.</p>
        <div>
          {currentUser && <label className="flex gap-1 items-center">
            <input type="radio" name="login-method" checked={loginMethod === "continue"} onChange={() => setLoginMethod("continue")} />
            Continue as {currentUser.username}
          </label>}
          <label className="flex gap-1 items-center">
            <input type="radio" name="login-method" checked={loginMethod === "spectator"} onChange={() => setLoginMethod("spectator")} />
            Log in as spectator
          </label>
          <label className="flex gap-1 items-center">
            <input type="radio" name="login-method" checked={loginMethod === "user"} onChange={() => setLoginMethod("user")} />
            Log in with account
          </label>
        </div>
        <StackLayout selection={loginMethod}>
          <StackPage id="continue">
            <button onClick={() => navigateToApp()} className="justify-center w-full">Continue</button>
          </StackPage>
          <StackPage id="user">{renderUserLogin()}</StackPage>
          <StackPage id="spectator">{renderSpectatorLogin()}</StackPage>
        </StackLayout>
      </div>
    </CentralBox>
  );
}

export default LoginForm;