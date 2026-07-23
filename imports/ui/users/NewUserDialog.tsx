import { Meteor } from "meteor/meteor";
import { SubmittableDlgApi, SumbittableDlg } from "../util/dialog/SubmittableDlg";
import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "../util/dialog/DialogButtons";
import { USERS_CONSTANTS } from "/imports/common/Users";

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
    }) as { error?: string, result?: string };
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
    <div className="com-patrykmalinowski-pomidor-form flex flex-col gap-1.5 max-w-96">
      <label>
        Username:
        <input type="text" autoComplete="username" value={username} maxLength={USERS_CONSTANTS.MAX_USERNAME_LENGTH} onChange={evt => setUsername(evt.target.value)} />
      </label>
      <label>
        Password:
        <input type="password" autoComplete="current-password" value={password} maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} onChange={evt => setPassword(evt.target.value)} />
      </label>
      <label>
        Confirm Password:
        <input type="password" autoComplete="current-password" value={confirmPassword} maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} onChange={evt => setConfirmPassword(evt.target.value)} />
      </label>
      <p className="com-patrykmalinowski-avocado-error-message">{errorMessage}</p>
      <DialogButtons show={["ok", "cancel"]} onPress={onButtonPressed} />
    </div>
  </SumbittableDlg>;
}

export default NewUserDialog;