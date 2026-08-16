import { Add, ArrowBack, Delete, Key, OpenInNew } from "@mui/icons-material";
import { Meteor } from "meteor/meteor";
import type { PomidorUser } from "../../data/users/PomidorUser";
import { UserEditor } from "./UserEditor";

import { useSubscribe, useTracker } from "meteor/react-meteor-data";
import React, { useContext, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { UserField } from "../tasksEditor/UserField";
import { CommonDialogsContext } from "../util/dialog/CommonDialogs";
import NewUserDialog, { NewUserDialogApi } from "./NewUserDialog";
import { getPomidorUser, pomidorUsers } from "/imports/db/users/PomidorUsers";
import ChangePasswordDlg, { ChangePasswordDlgApi } from "/imports/ui/users/ChangePasswordDlg";
import PomidorTable, {
  Column,
  Columns,
  Row,
} from "/imports/ui/util/table/PomidorTable";
import PomidorGlobals from "/imports/util/PomidorGlobals";


export function UsersEditor() {
  let loading = useSubscribe("users.allUsers");
  let location = useLocation();

  const userId = location.pathname.match(/^\/app\/users\/([^/]+)$/)?.[1] ?? null;


  if (loading()) {
    return <p>Loading...</p>;
  }

  return <>
    <div hidden={!!userId}>
      <MainEditor />
    </div>
    <div hidden={!userId}>
      <UserEditorPage />
    </div>
  </>;
}

function UserEditorPage() {
  let location = useLocation();
  let navigate = useNavigate();

  const userId = location.pathname.match(/^\/app\/users\/([^/]+)$/)?.[1] ?? null;
  let user = useTracker<PomidorUser | undefined>(() => pomidorUsers.find({ _id: userId! }).fetch()[0]);

  if (user == null) {
    return <p>User not found</p>;
  }

  return <div className="flex h-full flex-col gap-2 p-1.5 overflow-y-auto">
    <div>
      <button type="button" onClick={() => navigate("/app/users")}><ArrowBack />Go Back</button>
    </div>
    <div className="flex-1">
      <UserEditor value={user} />
    </div>
  </div>;
}

const MainEditor = () => {
  // PROPERTIES
  let newUserDlg: React.MutableRefObject<NewUserDialogApi | null> = useRef(null);

  /**
   * All users shown in the table
   */
  let users: PomidorUser[] = useTracker(() => pomidorUsers.find({}).fetch());
  let [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  let dialogsApi = useContext(CommonDialogsContext);
  let appUser = useTracker(() => getPomidorUser());
  let changePasswordDlg = useRef<ChangePasswordDlgApi>(null);
  let navigate = useNavigate();


  users.sort((a, b) => {
    return a.username!.localeCompare(b.username!);
  });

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

  const selectedUser: PomidorUser | null = getSelectedUser();

  function onChangeSelection(rowIds: string[]) {
    setSelectedUsers(rowIds);
  }

  let canModifyUser = selectedUser && (appUser?.isAdmin || (appUser && selectedUser.playgroundUser));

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



  let toolbarAndTable =
    <div className="h-full min-h-0 flex flex-col gap-1.5 p-1.5">
      <div className="com-patrykmalinowski-avocado-toolbar">
        <button
          disabled={!appUser}
          onClick={async () => {
            let userId = await newUserDlg.current?.open();
            if (userId) {
              setSelectedUsers([userId]);
            }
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
        <button className="lg:hidden!" disabled={!selectedUser} onClick={() => navigate(`/app/users/${selectedUser?._id}`)}><OpenInNew /> View Details</button>
      </div>

      <div className="flex-1 min-h-0">
        <PomidorTable
          selection={selectedUsers}
          selectionMode="single"
          onChangeSelection={onChangeSelection}
        >
          <Columns>
            <Column id="username" title="Username" width={180} />
            <Column id="playgroundUser" title="Playground User" />
            <Column id="createdAt" title="Date Joined" />
            <Column id="lastLogin" title="Last Login" />
          </Columns>
          {users.map((user) => (
            <Row key={user._id} id={user._id}>
              <td className="overflow-hidden"><UserField className="min-w-32" userId={user._id} /></td>
              <td>{user.playgroundUser ? "Yes" : "No"}</td>
              <td>{PomidorGlobals.formatDate(user.createdAt)}</td>
              <td>{user.lastLogin ? PomidorGlobals.formatDate(user.lastLogin, true) : "Never"}</td>
            </Row>
          ))}
        </PomidorTable>
      </div>
    </div>;

  const renderDesktop = () => {
    return <div className="com-patrykmalinowski-pomidor-users-editor-desktop flex flex-row h-full">
      <div className="flex flex-col gap-1.5 p-1.5 w-125">
        {toolbarAndTable}
      </div >
      {
        selectedUser ? <div className="flex-1 flex">
          <div className="com-patrykmalinowski-pomidor-users-editor__separator h-full w-1"></div>
          <div className="com-patrykmalinowski-pomidor-users-editor__editor-container flex-1 p-2">
            <UserEditor value={selectedUser} />
          </div>
        </div> : null
      }
    </div >
  }

  return <>
    <div className="lg:hidden h-full">
      {toolbarAndTable}
    </div>
    <div className="hidden lg:block h-full">
      {renderDesktop()}
    </div>
    <NewUserDialog myRef={newUserDlg} />
    {selectedUser ? <ChangePasswordDlg isAdmin={true} myRef={changePasswordDlg} username={selectedUser.username} /> : null}
  </>
};

export default UsersEditor;

