import { Meteor } from "meteor/meteor";
import { useState } from "react";
import React from "react";
import { HeaderLeft } from "../HeaderLeft";
import { useNavigate } from "react-router";

export const RegistrationForm = () => {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");
  let navigate = useNavigate();


  async function register(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    await Meteor.callAsync("users.registerUser", { username, password }).then(async userId => {
      await Meteor.loginWithPassword({ username }, password);
      setTimeout(() => navigate("/app"), 100); // slight delay to ensure login completes before navigating
    }).catch(error => {
      setErrorMessage("Registration Failed: " + error.message);
    });
  }

  return (<><div className="header">
    <div className="header">
      <HeaderLeft username={null} />
    </div>
  </div>
    <div className="login-form-outer box" style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100%"
    }}>
      <div className="loginWindow" style={{
        border: "1px solid black",
        borderRadius: "5px",
        padding: "10px",
        marginTop: "50px",

        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "10px"
      }}>
        <h2 style={{ textAlign: "center", }}>Register</h2>
        <form style={{ maxWidth: "500px" }} onSubmit={register}>
          <label>Username:</label>
          <input className="field" type="username" required value={username} onChange={evt => setUsername(evt.target.value)} />
          <label>Password:</label>
          <input className="field" type="password" required value={password} onChange={evt => setPassword(evt.target.value)} />
          <label>Confirm Password:</label>
          <input className="field" type="password" required value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
          <button type="submit">Register!</button>
          <button className="extra" type="button" onClick={() => navigate("/")}>Login as existing user</button>
        </form>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div></>);
}

export default RegistrationForm;