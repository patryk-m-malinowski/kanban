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

  return (
    <div className="flex flex-col min-h-screen">
      <div className="com-patrykmalinowski-pomidor-header">
        <HeaderLeft username={null} />
      </div>
      <div className="p-5 flex-1 flex justify-center items-center h-full">
        <div className="login-window border border-black rounded p-2.5 flex flex-col justify-center gap-2.5">
          <h2 className="text-center">Register</h2>
          <form className="com-patrykmalinowski-pomidor-form max-w-xl" onSubmit={register}>
            <label>
              Username:
              <input className="field" type="username" required value={username} onChange={evt => setUsername(evt.target.value)} />
            </label>
            <label>
              Password:
              <input className="field" type="password" required value={password} onChange={evt => setPassword(evt.target.value)} />
            </label>
            <label>
              Confirm Password:
              <input className="field" type="password" required value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
            </label>
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <div>
              By registering, please be aware that:
              <ul>
                <li>Your username will be visible to other users, so please do not enter any personal information into the username field.</li>
                <li>Your account will be deleted after 7 days of inactivity.</li>
              </ul>
              <div className="flex items-start gap-1.5">
                <input type="checkbox" required /> <p>I have read and agree to the above conditions, and acknowledge the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
              </div>
            </div>
            <button type="submit">Register!</button>
            <button className="extra" type="button" onClick={() => navigate("/")}>Login as existing user</button>
          </form>
        </div>
      </div>
    </div>);
}

export default RegistrationForm;