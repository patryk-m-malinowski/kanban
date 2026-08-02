import { Meteor } from "meteor/meteor";
import GroupBox from "/imports/ui/util/GroupBox";
import dayjs from "dayjs";
import ChangePasswordDlg, { ChangePasswordDlgApi } from "./ChangePasswordDlg";
import { Close, Key, Logout, Edit, Link } from "@mui/icons-material";
import { Accounts } from "meteor/accounts-base";
import React, { useContext, useRef } from "react";
import { CommonDialogsApi, CommonDialogsContext } from "../util/dialog/CommonDialogs";
import { useNavigate } from "react-router";
import { PomidorUser } from "../../data/users/PomidorUser";
import Tippy from "@tippyjs/react";
import { getPomidorUser } from "/imports/db/users/PomidorUsers";

/**
 * A component that allows the user to edit a system user's details.
 */

export const UserProfileEditor = ({ value }: { value: PomidorUser }) => {
  let changePasswordDlg: React.MutableRefObject<ChangePasswordDlgApi | null> = useRef(null);

  let dialogsApi = useContext<CommonDialogsApi>(CommonDialogsContext);
  let navigate = useNavigate();

  let currentUser = getPomidorUser();

  async function changePassword(): Promise<void> {
    let userData = await changePasswordDlg.current!.open();
    if (!userData) return;
    let { currentPassword, newPassword } = userData;
    try {
      await new Promise((resolve, reject) => {
        Accounts.changePassword(currentPassword, newPassword, (err: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(null);
          };
        });
      });
      dialogsApi.showInfo("Password Changed", "Your password has been changed successfully.");
    } catch (e: any) {
      if (e.error === 403) {
        dialogsApi.showError("Failed to change password", "Wrong password entered.");
      } else {
        throw e;
      }
    }
  }

  async function changeUsername() {
    let newUsername = await dialogsApi.showPrompt("Change Username", "Enter your new username:", value.username);
    if (!newUsername) return;

    let { error } = await Meteor.callAsync("users.setUsername", value._id, newUsername) as { ok?: boolean, error?: string };

    if (error == "username-taken") {
      dialogsApi.showError("Failed to change username", "This username is already taken. Please choose a different username.");
    } else {
      dialogsApi.showInfo("Username Changed", "Your username has been changed successfully.");
    }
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
    <div className="flex flex-col gap-4">
      <div className="com-patrykmalinowski-avocado-toolbar">
        <button onClick={changePassword}><Key />Change Password</button>
        <button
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
        {currentUser?.isAdmin && <button onClick={onShowConnectionInfo}><Link />Show Connection Info</button>}
      </div>
      <div className="max-w-100">
        <GroupBox label="Details">
          <div className="com-patrykmalinowski-pomidor-form flex flex-col gap-1.5">
            <label>
              Username:
              <div className="flex gap-1.5 items-center">
                <input type="text" readOnly={true} value={value.username} />
                <Tippy content="Change Username">
                  <button onClick={changeUsername} aria-label="Change Username"><Edit /></button>
                </Tippy>
              </div>
            </label>
            <label>
              Date Joined:
              <input
                type="text"
                readOnly={true}
                value={dayjs(value.createdAt).format("DD/MM/YYYY")}
              />
            </label>
          </div>
        </GroupBox>
      </div>
    </div>
    <ChangePasswordDlg isAdmin={false} myRef={changePasswordDlg} username={value.username} />
  </>;
}

export default UserProfileEditor;
