import { Add, Delete, Key } from "@mui/icons-material";
import { Meteor } from "meteor/meteor";
import type { PomidorUser } from "../../data/users/PomidorUser";
import { UserEditor } from "./UserEditor";

import { useSubscribe, useTracker } from "meteor/react-meteor-data";
import React, { useContext, useRef, useState } from "react";
import { CommonDialogsContext } from "../util/dialog/CommonDialogs";
import NewUserDialog, { NewUserDialogApi } from "./NewUserDialog";
import { getPomidorUser, pomidorUsers } from "/imports/db/users/PomidorUsers";
import ChangePasswordDlg, { ChangePasswordDlgApi } from "/imports/ui/users/ChangePasswordDlg";
import DoveTable, {
  type Column,
} from "/imports/ui/util/table/DoveTable";
import PomidorGlobals from "/imports/util/PomidorGlobals";
import { UserField } from "../tasksEditor/UserField";


const COLUMNS: Column<PomidorUser>[] = [
  {
    key: "username",
    title: "Username",
    value: (user: PomidorUser) => <UserField userId={user._id} showIcon={true} />,
    width: 180,
    sortable: true,
  },
  {
    key: "playgroundUser",
    title: "Playground User",
    value: (user: PomidorUser) => user.playgroundUser ? "Yes" : "No"
  },
  {
    key: "createdAt",
    title: "Date Joined",
    value: (user: PomidorUser) => PomidorGlobals.formatDate(user.createdAt),
    sortable: true
  },
  {
    key: "lastLogin",
    title: "Last Login",
    value: (user: PomidorUser) => PomidorGlobals.formatDate(user.lastLogin, true),
    sortable: true
  }
];

export const UsersEditor = () => {
  // PROPERTIES
  let newUserDlg: React.MutableRefObject<NewUserDialogApi | null> = useRef(null);

  let loading = useSubscribe("users.allUsers");

  /**
   * All users shown in the table
   */
  let users: PomidorUser[] = useTracker(() => pomidorUsers.find({}).fetch());
  let [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  let dialogsApi = useContext(CommonDialogsContext);
  let appUser = useTracker(() => getPomidorUser());
  let changePasswordDlg = useRef<ChangePasswordDlgApi>(null);

  users.sort((a, b) => {
    return a.username!.localeCompare(b.username!);
  });

  if (loading()) {
    return <p>Loading...</p>;
  }

  // METHODS
  const getSelectedUser = (): PomidorUser | null => {
    for (let id of selectedUsers) {
      let user = users.find(u => u._id === id);
      if (user) {
        return user;
      }
    }
    return null;
  }

  let selectedUser: PomidorUser | null = getSelectedUser();

  async function onDeleteUserPressed() {
    let confirm = await dialogsApi.showConfirmation("Delete User", "Are you sure you want to delete this user? This could have very serious consequences so please ensure you know exactly what you're doing!");
    if (!confirm) return;

    await Meteor.callAsync("users.removeUser", selectedUser?._id);
  }

  async function onChangePasswordPressed() {
    let user = selectedUser!;
    let userData = await changePasswordDlg.current!.open();
    if (!userData) return;
    let { newPassword } = userData;
    await Meteor.callAsync("users.changePassword", user._id, newPassword);
    dialogsApi.showInfo("Password changed", "Password changed successfully");
  }

  const renderMobile = () => {
    return <div className="flex gap-1 p-1.5 flex-col h-full">
      <p>All Users:</p>
      <div className="com-patrykmalinowski-pomidor-users-list overflow-y-scroll flex flex-col">
        {
          users.map((user) => {
            return <div key={user._id} className="com-patrykmalinowski-pomidor-users-list__item flex flex-col gap-1 p-1">
              <UserField userId={user._id} showIcon={true} />
              <span>Member since {PomidorGlobals.formatDate(user.createdAt)}</span>
            </div>
          })
        }
      </div>
    </div>;
  };

  const renderDesktop = () => {
    let canModifyUser = selectedUser && (appUser?.isAdmin || (appUser && selectedUser.playgroundUser))
    return <div className="com-patrykmalinowski-pomidor-users-editor-desktop flex flex-row h-full">
      <div className="flex flex-col gap-1.5 p-1.5">
        <div className="com-patrykmalinowski-avocado-toolbar">
          <button
            disabled={!appUser}
            onClick={async () => {
              newUserDlg.current?.open();
            }}>
            <Add />
            Create User
          </button>
          <button
            disabled={!canModifyUser}
            onClick={onDeleteUserPressed}>
            <Delete />
            Delete User
          </button>
          <button
            disabled={!canModifyUser}
            onClick={onChangePasswordPressed}>
            <Key />
            Change Password
          </button>

        </div>

        <div className="w-125">
          <DoveTable
            maxHeight="500px"
            columns={COLUMNS}
            rows={users}
            onChangeSelection={setSelectedUsers}
          ></DoveTable>
        </div>
      </div >
      {
        selectedUser ? <div className="flex-1 flex">
          <div className="com-patrykmalinowski-pomidor-users-editor__separator h-full w-1"></div>
          <div className="com-patrykmalinowski-pomidor-users-editor__editor-container flex-1 p-2">
            <UserEditor value={selectedUser} />
          </div>
        </div> : null
      }
      <NewUserDialog myRef={newUserDlg} />
      {selectedUser ? <ChangePasswordDlg isAdmin={true} myRef={changePasswordDlg} username={selectedUser.username} /> : null}
    </div >
  }

  return <>
    <div className="lg:hidden h-full">
      {renderMobile()}
    </div>
    <div className="hidden lg:block h-full">
      {renderDesktop()}
    </div>
  </>
};

export default UsersEditor;

