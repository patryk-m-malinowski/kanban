import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
import { UserEditor } from "./UserEditor";
import { Add } from "@mui/icons-material";

import DoveTable, {
  type Column,
} from "/imports/ui/util/table/DoveTable";
import NewUserDialog, { NewUserDialogApi } from "./NewUserDialog";
import { useSubscribe } from "meteor/react-meteor-data";
import React, { useRef, useState } from "react";
import { useIsDesktop } from "../util/window";
import dayjs from "dayjs";

export const UsersEditor = () => {
  let loading = useSubscribe("users.allUsers");

  let newUserDlg: React.MutableRefObject<NewUserDialogApi | null> = useRef(null);

  /**
   * Users selected in the table
   */
  let [selectedUsers, setSelectedUsers] = useState([] as User[]);

  let isDesktop = useIsDesktop();

  /**
   * All users shown in the table
   */
  let users: User[] = Meteor.users.find().fetch() as User[];

  users.sort((a, b) => {
    return a.username!.localeCompare(b.username!);
  });

  if (loading()) {
    return <p>Loading...</p>;
  }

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

  const renderMobile = () => {
    return <div className="box" style={{ padding: "5px" }}>
      <strong><p>All Users:</p></strong>
      <div className="list" style={{ display: "flex", flexDirection: "column", maxHeight: "100%", overflowY: "scroll" }}>
        {
          users.map((user) => {
            return <div key={user._id} className="list-item" style={{
              display: "flex", flexDirection: "column", gap: "5px", padding: "5px"
            }} onClick={() => setSelectedUsers([user])}>
              <strong>{user.username}</strong>
              <span>Member since {dayjs(user.profile.dateJoined).format("DD MMM YYYY")}</span>
            </div>
          })
        }
      </div>
    </div>;
  };

  const renderDesktop = () => {
    return <div className="box" style={{
      display: "flex",
      flexDirection: "row",
      height: "100%",

    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "5px", padding: "5px" }}>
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
        selectedUsers[0] ? < div style={{
          flex: 1,
          overflow: "scroll",
          display: "flex"
        }} className="box" >
          <div className="separator" style={{ height: "100%", width: "5px" }}></div>
          <div style={{ flex: 1, padding: "5px" }}>
            <UserEditor value={selectedUsers[0]} />
          </div>
        </div > : null
      }
      <NewUserDialog myRef={newUserDlg} />
    </div >
  }

  return isDesktop ? renderDesktop() : renderMobile()
};

export default UsersEditor;

