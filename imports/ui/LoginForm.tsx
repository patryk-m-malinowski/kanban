import { Meteor } from "meteor/meteor";
import React, { useState } from "react";
import HeaderLeft from "./HeaderLeft";
import { useNavigate } from "react-router";
import { ThemeSelector } from "./header/ThemeSelector";
import Tippy from "@tippyjs/react";

export function LoginForm() {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");
  let [loginMethod, setLoginMethod] = useState<"user" | "spectator">("spectator");
  let navigate = useNavigate();

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage("");
    let loginError = await new Promise((resolve, reject) => {
      Meteor.loginWithPassword({ username }, password, (error) => {
        if (error) {
          resolve(error);
        } else {
          navigate("/app");
          resolve(null);
        }
      });
    });

    if (loginError) {
      setErrorMessage("Login Failed. Please try again.");
    }
  }

  function register() {
    navigate("/register");
  }


  const renderUserLogin = () => {
    return <>
      <form className="com-patrykmalinowski-pomidor-form max-w-xl" onSubmit={onSubmit} action="/" method="POST">
        <label>
          Username:
          <input type="text" name="username" value={username} required onChange={evt => setUsername(evt.target.value)} />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={password} required onChange={evt => setPassword(evt.target.value)} />
        </label>
        <button className="justify-center" type="submit">Log In</button>
        <button className="com-patrykmalinowski-avocado-button-extra justify-center" onClick={register}> Create Account</button>
      </form>
      {errorMessage && <p className="com-patrykmalinowski-avocado-error-message">{errorMessage}</p>}
    </>;
  };

  const renderSpectatorLogin = () => {
    const onSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      Meteor.logout(() => navigate("/app"));
    }
    return <>
      <p>You will be able to view the data but you won't be able to make any changes.
        If you want to make changes, please create an account (no personal information required).</p>
      <button onClick={onSubmit} className="justify-center">Log In</button>
    </>;
  };

  return (
    <div className="com-patrykmalinowski-pomidor-login-form w-screen h-screen flex flex-col">
      <div className="com-patrykmalinowski-pomidor-header">
        <HeaderLeft username={null} />
        <Tippy content="Select theme">
          <div className="com-patrykmalinowski-pomidor-header-theme-selector h-full flex items-center justify-center">
            <ThemeSelector />
          </div>
        </Tippy>
      </div>
      <div className="com-patrykmalinowski-pomidor-login-form__outer flex justify-center h-full items-center lg:items-center">
        <div className="com-patrykmalinowski-pomidor-login-form__box flex flex-col justify-center gap-2.5 w-full max-w-xs">
          <h2 className="text-center font-bold">Log In</h2>
          <div>
            <label className="flex gap-1 items-center">
              <input type="radio" name="login-method" checked={loginMethod === "spectator"} onChange={() => setLoginMethod("spectator")} />
              Log in as spectator
            </label>
            <label className="flex gap-1 items-center">
              <input type="radio" name="login-method" checked={loginMethod === "user"} onChange={() => setLoginMethod("user")} />
              Log in with account
            </label>
          </div>
          {loginMethod === "user" ? renderUserLogin() : renderSpectatorLogin()}
        </div>
      </div>
    </div>);
}

export default LoginForm;