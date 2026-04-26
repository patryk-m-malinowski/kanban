import { Meteor } from "meteor/meteor";
import GroupBox from "/imports/ui/util/GroupBox";
import dayjs from "dayjs";
import ChangePasswordDlg, { ChangePasswordDlgApi } from "./ChangePasswordDlg";
import { Close, Key, Logout } from "@mui/icons-material";
//@ts-ignore
import { Accounts } from "meteor/accounts-base";
import React, { useContext, useRef } from "react";
import { CommonDialogsApi, CommonDialogsContext } from "../util/dialog/CommonDialogs";

/**
 * A component that allows the user to edit a system user's details.
 */

export const UserProfileEditor = ({ value }: { value: any }) => {
  let changePasswordDlg: React.MutableRefObject<ChangePasswordDlgApi | null> = useRef(null);

  let dialogsApi = useContext<CommonDialogsApi>(CommonDialogsContext);

  async function changePassword(): Promise<void> {
    let out = await changePasswordDlg.current!.open();
    if (!out) return;
    let { currentPassword, newPassword } = out;
    try {
      await new Promise((resolve, reject) => {
        Accounts.changePassword(currentPassword!, newPassword, (err: any) => {
          if (err) reject(err);
          else resolve(null);
        });
      });
    } catch (e) {
      dialogsApi.showError("Failed to change password", (e as any).toString());
    }
  }

  async function onLogoutClicked() {
    let choice = await dialogsApi.showConfirmation("Log Out", "Are you sure you want to log out?");
    if (choice) {
      Meteor.logout();
    }
  }

  return <>
    <div id="editor" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div className="toolbar">
        <button onClick={changePassword}><Key />Change Password</button>
        <button
          id="btnRemove"
          onClick={async () => {
            if (
              await dialogsApi.showConfirmation(
                "Delete Account",
                "Are you sure you want to delete your account? Your account will be gone forever!",
              )
            ) {
              Meteor.callAsync("users.removeUser", value._id);
            }
          }}><Close />{"Delete Account"}</button>
        <button onClick={onLogoutClicked}><Logout />Log Out</button>
      </div>
    </div>
    <div style={{
      display: "flex",
      gap: "1rem"
    }}>
      <div style={{ maxWidth: 400 }}>
        <GroupBox label={"Details"}>
          <div className="form">
            <p>Username:</p>
            <input className="field" readOnly={true} value={value.emails[0].address} />
            <p>Date Joined:</p>
            <input
              className="field"
              readOnly={true}
              value={dayjs(value.profile.dateJoined).format("DD/MM/YYYY")}
            />
          </div>
        </GroupBox>
      </div>
    </div>
    <ChangePasswordDlg isAdmin={false} myRef={changePasswordDlg} />
  </>;
}

export default UserProfileEditor;
