import React, { useImperativeHandle, useRef, useState } from "react";
import { Check, Close } from "@mui/icons-material";
import { SubmittableDlgApi, SumbittableDlg } from "../util/dialog/SubmittableDlg";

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

  return <SumbittableDlg title="Change Password" myRef={dialog}>
    <div className="dialog-title" id="title">Change Password</div>
    <div className="dialog-content form">
      {!isAdmin ?
        <>
          <p>Current Password:</p>
          <input className="field" type="password" value={currentPassword} onChange={evt => setCurrentPassword(evt.target.value)} />
        </> : null
      }
      <p>New Password:</p>
      <input className="field" type="password" value={password} onChange={evt => setPassword(evt.target.value)} />
      <p>Confirm Password:</p>
      <input className="field" type="password" value={confirmPassword} onChange={evt => setConfirmPassword(evt.target.value)} />
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
    <div className="dialog-buttons dialog-toolbar">
      <button
        onClick={async () => {
          if (password !== confirmPassword) {
            setErrorMessage("Passwords do not match.");
            return;
          }
          dialog.current!.submit({ currentPassword: currentPassword, newPassword: password });
        }}><Check />Submit</button>
      <button
        onClick={() => {
          dialog.current!.submit(null);
        }}><Close />Cancel</button>
    </div>
  </SumbittableDlg>
};

export default ChangePasswordDlg;