import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
import { UserEditor } from "./UserEditor";
import { Add } from "@mui/icons-material";

import DoveTable, {
  type Column,
} from "/imports/ui/util/table/DoveTable";
import NewUserDialog, { NewUserDialogApi } from "./NewUserDialog";
import { useSubscribe, useTracker } from "meteor/react-meteor-data";
import React, { useRef, useState } from "react";
import dayjs from "dayjs";

const COLUMNS: Column<User>[] = [
  {
    key: "username",
    title: "Username",
    //@ts-ignore
    value: (user: User) => user.username,
    sortable: true,
  },
  {
    key: "createdAt",
    title: "Date Joined",
    //@ts-ignore
    value: (user: User) => dayjs(user.createdAt).format("DD MMM YYYY"),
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
  let users: User[] = useTracker(() => Meteor.users.find({}).fetch() as User[]);
  let [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  users.sort((a, b) => {
    return a.username!.localeCompare(b.username!);
  });

  if (loading()) {
    return <p>Loading...</p>;
  }

  // METHODS
  const getSelectedUser = (): User | null => {
    for (let id of selectedUsers) {
      let user = users.find(u => u._id === id);
      if (user) {
        return user;
      }
    }
    return null;
  }

  let selectedUser: User | null = getSelectedUser();

  const renderMobile = () => {
    return <div className="com-patrykmalinowski-pomidor-users-editor p-1.5 flex flex-col h-full">
      <strong><p>All Users:</p></strong>
      <div className="com-patrykmalinowski-pomidor-users-list list overflow-y-scroll flex flex-col">
        {
          users.map((user) => {
            return <div key={user._id} className="com-patrykmalinowski-pomidor-users-list__item flex flex-col gap-1 p-1">
              <strong>{user.username}</strong>
              <span>Member since {dayjs(user.createdAt).format("DD MMM YYYY")}</span>
            </div>
          })
        }
      </div>
    </div>;
  };

  const renderDesktop = () => {
    return <div className="com-patrykmalinowski-pomidor-users-editor flex flex-row h-full">
      <div className="flex flex-col gap-1.5 p-1.5">
        <div className="com-patrykmalinowski-avocado-toolbar flex flex-row">
          <button
            onClick={async () => {
              newUserDlg.current?.open();
            }}><Add />Create User</button>
        </div>

        <div className="w-[500px]">
          <DoveTable
            maxHeight="500px"
            columns={COLUMNS}
            rows={users}
            onChangeSelection={setSelectedUsers}
          ></DoveTable>
        </div>
      </div >
      {
        selectedUser ? <div className="flex-1 overflow-scroll flex">
          <div className="com-patrykmalinowski-pomidor-users-editor__separator h-full w-1"></div>
          <div className="com-patrykmalinowski-pomidor-users-editor__editor-container flex-1 p-1.5">
            <UserEditor value={selectedUser} />
          </div>
        </div> : null
      }
      <NewUserDialog myRef={newUserDlg} />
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

