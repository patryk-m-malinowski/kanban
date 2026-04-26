import { Meteor } from "meteor/meteor";
import { useState } from "react";
import { Accounts } from "meteor/accounts-base";

export const RegistrationForm = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  async function register() {
    let registerError = await new Promise((resolve, reject) => {
      Accounts.createUserAsync({ email, password }, (error) => {
        if (error) {
          resolve(error);
        } else {
          resolve(null);
        }
      });
    });

    if (registerError) {
      setErrorMessage("Registration Failed. Please try again.");
    }
  }

  return (<><div className="header">
    <div className="header-left">
      <img src="/ltf-logo.jpg" alt="LTF Logo" className="ltf-logo" />
      <h1>Pomidor Web Service</h1>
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
        <div className="form" style={{ maxWidth: "500px" }}>
          <p>Email:</p>
          <input className="field" type="email" value={email} onChange={evt => setEmail(evt.target.value)} />
          <p>Password:</p>
          <input className="field" type="password" value={password} onChange={evt => setPassword(evt.target.value)} />
          <p>Confirm Password:</p>
          <input className="field" type="password" value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
        </div>
        <button onClick={register}>Go!</button>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div></>);
}

export default RegistrationForm;