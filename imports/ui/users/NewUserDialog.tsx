import { Meteor } from "meteor/meteor";
import { SubmittableDlgApi, SubmittableDlg } from "../util/dialog/SubmittableDlg";
import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "../util/dialog/DialogButtons";
import { USERS_CONSTANTS } from "../../common/UsersConstants";
import { StackLayout, StackPage } from "../util/StackLayout";
import PasswordEditor from "../util/PasswordEditor";

export interface NewUserDialogApi {
  /**
   * 
   * @returns The user ID if one was created, null if not
   */
  open: () => Promise<string | null>;
}

interface Props {
  myRef: React.Ref<NewUserDialogApi>;
}

/**
 * A dialog that allows the user to create a new user.
 */
export const NewUserDialog = (props: Props) => {
  let dialog: React.MutableRefObject<SubmittableDlgApi<string> | null> = useRef(null);
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMessage("passwords-do-not-match");
      return;
    }

    let result = await Meteor.callAsync("users.createUser", {
      username,
      password,
      playgroundUser: true
    }) as { error?: string, userId?: string };
    if (result.error) {
      setErrorMessage(result.error);
      return;
    }
    dialog.current!.submit(result.userId ?? null);
  };


  useImperativeHandle(props.myRef, () => ({
    open(): Promise<string | null> {
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setErrorMessage("");
      return dialog.current!.open();
    }
  }));

  return <SubmittableDlg<string> title="New User" myRef={dialog}>
    <form className="com-patrykmalinowski-pomidor-form flex flex-col gap-1.5 max-w-96" onSubmit={onSubmit}>
      <label>
        Username:
        <input type="text" autoComplete="username" required value={username} maxLength={USERS_CONSTANTS.MAX_USERNAME_LENGTH} onChange={evt => setUsername(evt.target.value)} />
      </label>
      <label>
        Password:
        <PasswordEditor autoComplete="current-password" required value={password} maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} onChange={evt => setPassword(evt.target.value)} />
      </label>
      <label>
        Confirm Password:
        <PasswordEditor autoComplete="current-password" required value={confirmPassword} maxLength={USERS_CONSTANTS.MAX_PASSWORD_LENGTH} onChange={evt => setConfirmPassword(evt.target.value)} />
      </label>
      <StackLayout selection={errorMessage}>
        <StackPage id="passwords-do-not-match">
          <p className="com-patrykmalinowski-avocado-error-message">Passwords do not match.</p>
        </StackPage>
        <StackPage id="username-taken">
          <p className="com-patrykmalinowski-avocado-error-message">The username is already taken. Please choose a different one.</p>
        </StackPage>
      </StackLayout>
      <DialogButtons show={["ok", "cancel"]} onCancel={() => dialog.current!.submit(null)} />
    </form>
  </SubmittableDlg>;
}

export default NewUserDialog;