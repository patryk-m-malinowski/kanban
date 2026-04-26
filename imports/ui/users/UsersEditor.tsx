import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
import { UserEditor } from "./UserEditor";
import { Add, Link } from "@mui/icons-material";

import DoveTable, {
  type Column,
} from "/imports/ui/util/table/DoveTable";
import NewUserDialog, { NewUserDialogApi } from "./NewUserDialog";
import { useSubscribe } from "meteor/react-meteor-data";
import React, { useRef, useState } from "react";

export const UsersEditor = () => {
  /**
   * All users shown in the table
   */
  let [users, setUsers] = useState([] as User[]);
  let newUserDlg: React.MutableRefObject<NewUserDialogApi | null> = useRef(null);

  /**
   * Users selected in the table
   */
  let [selectedUsers, setSelectedUsers] = useState([] as User[]);
  let selectedUser: User | null = null;

  const COLUMNS: Column<User>[] = [
    {
      key: "email",
      title: "Email",
      value: (user: User) => user.emails[0].address,
      sortable: true,
    },
  ];

  let loading = useSubscribe("users.allUsers");

  if (!loading) {
    refresh();
  }

  function refresh(): void {
    let temp: User[] = Meteor.users.find().fetch() as unknown as User[];
    temp.forEach((u) => {
      u.profile = u.profile ?? {};
      u.emails = u.emails ?? [];
      u.profile.name = u.profile.name ?? "(no name)";
    });

    temp.sort((a, b) => {
      return a.profile.name.localeCompare(b.profile.name);
    });

    setUsers(temp);
  }

  return <>
    <div style={{
      display: "flex",
      flexDirection: "row",
      padding: "5px",
      gap: "5px"
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }} className="box">
        <div style={{ display: "flex", flexDirection: "row" }} className="toolbar">
          <button
            onClick={async () => {
              newUserDlg.current?.open();
            }}><Add />Create User</button>
        </div>

        <div style={{ width: 500 }}>
          <DoveTable
            maxHeight="500px"
            columns={COLUMNS}
            rows={users}
            selectedRows={selectedUsers}
            onChangeSelectedRows={(rows) => setSelectedUsers(rows)}
          ></DoveTable>
        </div>
      </div >
      {
        selectedUser ? < div style={{
          flex: 1,
          overflow: "scroll",
        }} className="box" >
          <UserEditor value={selectedUser} />
        </div > : null
      }
      <NewUserDialog myRef={newUserDlg} />
    </div >
  </>
};

export default UsersEditor;

