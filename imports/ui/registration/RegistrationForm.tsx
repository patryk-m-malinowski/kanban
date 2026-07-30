import { Meteor } from "meteor/meteor";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { USERS_CONSTANTS } from "../../common/UsersConstants";
import { CentralBox } from "../util/CentralBox";
import { StackLayout, StackPage } from "../util/StackLayout";
import PasswordEditor from "../util/PasswordEditor";
import { pomidorSettings } from "/imports/common/PomidorSettings";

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
      setErrorMessage("passwords-do-not-match");
      return;
    }

    let { error } = await Meteor.callAsync("users.createUser", { username, password, playgroundUser: false }) as any

    if (error) {
      setErrorMessage(error);
    } else {
      await Meteor.loginWithPassword({ username }, password);
      setTimeout(() => navigate("/app"), 100); // slight delay to ensure login completes before navigating
    }
  }

  return (
    <CentralBox>
      <div className="flex flex-col items-stretch gap-2">
        <h2 className="text-center">Register</h2>
        <form className="com-patrykmalinowski-pomidor-form" onSubmit={register}>
          <label>
            Username:
            <input type="text" autoComplete="username" maxLength={USERS_CONSTANTS.MAX_USERNAME_LENGTH} required value={username} onChange={evt => setUsername(evt.target.value)} />
          </label>
          <label>
            Password:
            <PasswordEditor autoComplete="current-password" maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} required value={password} onChange={evt => setPassword(evt.target.value)} />
          </label>
          <label>
            Confirm Password:
            <PasswordEditor autoComplete="current-password" maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} required value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
          </label>
          <p> By registering, please be aware that:</p>
          <ul>
            <li>Your username and any text you enter into the tasks will be publicly visible to other users.
              The author of this application accepts no responsibility for GDPR breaches or harm caused to users resulting from usage of this app.
              It is your responsibility that you do not enter anything confidential or inappropriate into this app.
            </li>
            <li>Your account and any other accounts you create will be deleted after 7 days of inactivity.</li>
          </ul>
          <div className="flex items-start gap-1.5">
            <input type="checkbox" required /> <p>I have read and agree to the above conditions, and acknowledge the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
          </div>
          <StackLayout selection={errorMessage}>
            <StackPage id="username-taken">
              <p className="com-patrykmalinowski-avocado-error-message">The username is already taken. Please choose a different one.</p>
            </StackPage>
            <StackPage id="passwords-do-not-match">
              <p className="com-patrykmalinowski-avocado-error-message">Passwords do not match.</p>
            </StackPage>
            <StackPage id="account-limit-reached">
              <p className="com-patrykmalinowski-avocado-error-message">You have reached the limit of {pomidorSettings.public.users.maxAccountsPerIp} user accounts from your IP address. Please delete some of your accounts in order to be able to create more.</p>
            </StackPage>
          </StackLayout>
          <button type="submit" className="justify-center">Register!</button>
          <button className="com-patrykmalinowski-avocado-button-extra justify-center" type="button" onClick={() => navigate("/")}>Login as existing user</button>
        </form>

      </div>
    </CentralBox>);
}

export default RegistrationForm;