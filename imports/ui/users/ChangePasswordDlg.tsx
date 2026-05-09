import React, { useImperativeHandle, useRef, useState } from "react";
import { SubmittableDlgApi, SumbittableDlg } from "../util/dialog/SubmittableDlg";
import { DialogButtons } from "../util/dialog/DialogButtons";

interface ReturnData {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordDlgApi {
  open: () => Promise<ReturnData | null>;
}

interface Props {
  isAdmin: boolean;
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
      setErrorMessage("Passwords do not match");
      return;
    }

    dialog.current!.submit({
      currentPassword,
      newPassword: password
    });
  }

  return <SumbittableDlg title="Change Password" myRef={dialog}>
    <form className="dialog-content" onSubmit={onSubmit}>
      {!isAdmin ?
        <>
          <label htmlFor="currentPassword">Current Password:</label>
          <input id="currentPassword" name="currentPassword" className="field" required type="password" value={currentPassword} onChange={evt => setCurrentPassword(evt.target.value)} />
        </> : null
      }
      <label htmlFor="newPassword">New Password:</label>
      <input id="newPassword" name="newPassword" className="field" type="password" required value={password} onChange={evt => setPassword(evt.target.value)} />
      <label htmlFor="confirmPassword">Confirm Password:</label>
      <input id="confirmPassword" name="confirmPassword" className="field" type="password" required value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      <DialogButtons show={["ok", "cancel"]} onPress={btn => btn == "cancel" && dialog.current!.submit(null)} />
    </form>
  </SumbittableDlg>
};

export default ChangePasswordDlg;