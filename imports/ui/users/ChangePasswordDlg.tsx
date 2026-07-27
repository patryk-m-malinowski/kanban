import React, { useImperativeHandle, useRef, useState } from "react";
import { SubmittableDlgApi, SubmittableDlg } from "../util/dialog/SubmittableDlg";
import { DialogButtons } from "../util/dialog/DialogButtons";
import { StackLayout, StackPage } from "../util/StackLayout";
import PasswordEditor from "../util/PasswordEditor";

interface ReturnData {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordDlgApi {
  open: () => Promise<ReturnData | null>;
}

interface Props {
  isAdmin: boolean;
  username: string;
  myRef: React.Ref<ChangePasswordDlgApi>;
}

export const ChangePasswordDlg = (props: Props) => {
  let { isAdmin } = props;
  let [errorMessage, setErrorMessage] = useState("");
  let [password, setPassword] = useState("");
  let [currentPassword, setCurrentPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let dialog = useRef<SubmittableDlgApi<ReturnData | null>>(null);

  useImperativeHandle(props.myRef, () => ({
    open(): Promise<ReturnData | null> {
      setErrorMessage("");
      setCurrentPassword("");
      setPassword("");
      setConfirmPassword("");
      return dialog.current!.open();
    }
  }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password != confirmPassword) {
      setErrorMessage("passwords-do-not-match");
      return;
    }

    dialog.current!.submit({
      currentPassword,
      newPassword: password
    });
  }

  return <SubmittableDlg title="Change Password" myRef={dialog}>
    <form className="com-patrykmalinowski-pomidor-form" onSubmit={onSubmit}>
      <input hidden readOnly autoComplete="username" name="username" value={props.username} />
      {!isAdmin ?
        <label >
          Current Password:
          <PasswordEditor name="currentPassword" autoComplete="current-password" required value={currentPassword} onChange={evt => setCurrentPassword(evt.target.value)} />
        </label>
        : null
      }
      <label>
        New Password:
        <PasswordEditor name="newPassword" autoComplete="new-password" required value={password} onChange={evt => setPassword(evt.target.value)} />
      </label>
      <label>
        Confirm Password:
        <PasswordEditor name="confirmPassword" autoComplete="new-password" required value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
      </label>
      <StackLayout selection={errorMessage}>
        <StackPage id="passwords-do-not-match">
          <p className="com-patrykmalinowski-avocado-error-message">Passwords do not match.</p>
        </StackPage>
      </StackLayout>
      <DialogButtons show={["ok", "cancel"]} onCancel={() => dialog.current!.submit(null)} />
    </form>
  </SubmittableDlg>
};

export default ChangePasswordDlg;