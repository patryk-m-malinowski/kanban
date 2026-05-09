import { Meteor } from "meteor/meteor";
import GroupBox from "/imports/ui/util/GroupBox";
import dayjs from "dayjs";
import ChangePasswordDlg, { ChangePasswordDlgApi } from "./ChangePasswordDlg";
import { Close, Key, Logout, Edit } from "@mui/icons-material";
import { Accounts } from "meteor/accounts-base";
import React, { useContext, useRef } from "react";
import { CommonDialogsApi, CommonDialogsContext } from "../util/dialog/CommonDialogs";
import { Tooltip } from "@mui/material";
import { useNavigate } from "react-router";
import { User } from "/imports/data/users/User";

/**
 * A component that allows the user to edit a system user's details.
 */

export const UserProfileEditor = ({ value }: { value: any }) => {
  let changePasswordDlg: React.MutableRefObject<ChangePasswordDlgApi | null> = useRef(null);

  let dialogsApi = useContext<CommonDialogsApi>(CommonDialogsContext);
  let navigate = useNavigate();

  let currentUser = Meteor.user() as User | null;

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

      dialogsApi.showInfo("Password Changed", "Your password has been changed successfully.");
    } catch (e) {
      dialogsApi.showError("Failed to change password", (e as any).toString());
    }
  }

  async function changeUsername() {
    let newUsername = await dialogsApi.showPrompt("Change Username", "Enter your new username:", value.username);
    if (!newUsername) return;
    try {
      await Meteor.callAsync("users.setUsername", value._id, newUsername);
    } catch (e) {
      dialogsApi.showError("Failed to change username", (e as any).toString());
      return;
    }

    dialogsApi.showInfo("Username Changed", "Your username has been changed successfully.");
  }

  async function onLogoutClicked() {
    let choice = await dialogsApi.showConfirmation("Log Out", "Are you sure you want to log out?");
    if (choice) {
      Meteor.logout();
      navigate("/");
    }
  }

  const onShowConnectionInfo = async () => {
    let data = await Meteor.callAsync("users.getConnectionInfo");
    dialogsApi.showInfo("Connection Info", JSON.stringify(data, null, 2));
  }

  return <>
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "1rem"
    }}>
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
              navigate("/");
            }
          }}><Close />{"Delete Account"}</button>
        <button onClick={onLogoutClicked}><Logout />Log Out</button>
        {currentUser?.isAdmin && <button onClick={onShowConnectionInfo}>Show Connection Info</button>}
      </div>
      <div style={{ maxWidth: 400 }}>
        <GroupBox label={"Details"}>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label>Username: </label>
            <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <input className="field" readOnly={true} value={value.username} />
              <Tooltip title="Change Username">
                <button onClick={changeUsername}><Edit /></button>
              </Tooltip>
            </div>
            <label>Date Joined:</label>
            <input
              className="field"
              readOnly={true}
              value={dayjs(value.createdAt).format("DD/MM/YYYY")}
            />
          </div>
        </GroupBox>
      </div>
    </div>
    <ChangePasswordDlg isAdmin={false} myRef={changePasswordDlg} />
  </>;
}

export default UserProfileEditor;
