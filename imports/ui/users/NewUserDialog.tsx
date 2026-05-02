import type { NewUser } from "/imports/data/users/NewUser";
import { Meteor } from "meteor/meteor";
import { SubmittableDlgApi, SumbittableDlg } from "../util/dialog/SubmittableDlg";
import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "../util/dialog/DialogButtons";

export interface NewUserDialogApi {
  open: () => void;
}

interface Props {
  myRef: React.Ref<NewUserDialogApi>;
}

/**
 * A dialog that allows the user to create a new user.
 */
export const NewUserDialog = (props: Props) => {
  let user: NewUser = { profile: {} } as NewUser;

  let dialog: React.MutableRefObject<SubmittableDlgApi<void> | null> = useRef(null);
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async () => {
    if (!username) {
      setErrorMessage("Username is required.");
      return;
    }
    if (!password) {
      setErrorMessage("Password is required.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    let result = await Meteor.callAsync("users.createUser", {
      username,
      password,
      profile: {
        name: "Name"
      }
    }) as { error: string | null; result: string | null; };
    if (result.error) {
      setErrorMessage(result.error);
      return;
    }
    dialog.current!.submit();
  };


  useImperativeHandle(props.myRef, () => ({
    open(): void {
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setErrorMessage("");
      dialog.current!.open();
    }
  }));

  const onButtonPressed = (btn: string) => {
    if (btn === "ok") {
      onSubmit();
    } else {
      dialog.current!.submit();
    }
  }

  return <SumbittableDlg title="New User" myRef={dialog}>
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      <p>Username:</p>
      <input className="field" value={username} onChange={evt => setUsername(evt.target.value)} />
      <p>Password:</p>
      <input className="field" type="password" value={password} onChange={evt => setPassword(evt.target.value)} />
      <p>Confirm Password:</p>
      <input className="field" type="password" value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
      <p className="error-message">{errorMessage}</p>
      <DialogButtons show={["ok", "cancel"]} onPress={onButtonPressed} />
    </div>
  </SumbittableDlg>;
}

export default NewUserDialog;