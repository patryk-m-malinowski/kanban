import { Meteor } from "meteor/meteor";
import React, { useState } from "react";
import HeaderLeft from "./HeaderLeft";
import { useNavigate } from "react-router";

export const LoginForm = () => {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");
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

  return (
    <div style={{ width: "100vw", height: "100vh", display: "flex", flexDirection: "column" }}>
      <div className="header">
        <HeaderLeft username={null} />
      </div>
      <div className="login-form-outer" style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%"
      }}>
        <div className="login-window" style={{
          border: "1px solid black",
          borderRadius: "5px",
          padding: "10px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "10px",
          width: "min(300px, 100%)"
        }}>
          <h2 style={{ textAlign: "center" }}>Log In</h2>
          <form style={{ maxWidth: "500px" }} onSubmit={onSubmit} action="/" method="POST">
            <label>Username:</label>
            <input className="field" name="username" value={username} required onChange={evt => setUsername(evt.target.value)} />
            <label>Password:</label>
            <input className="field" name="password" type="password" value={password} required onChange={evt => setPassword(evt.target.value)} />
            <button style={{ gridColumn: "span 2" }} type="submit">Log In</button>
            <button style={{ gridColumn: "span 2" }} className="extra" onClick={register}> Create Account</button>
          </form>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
        </div>
      </div>
    </div>);
}

export default LoginForm;