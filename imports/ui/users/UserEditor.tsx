import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
import GroupBox from "/imports/ui/util/GroupBox";
import DateViewer from "/imports/ui/util/DateViewer";
import React, { useContext } from "react";

export const UserEditor = (props: { value: User }) => {
  let { value } = props;
  let currentUser: User | null = Meteor.user() as User | null;

  const onAdminChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    Meteor.callAsync("users.updateUser", value._id, "isAdmin", evt.target.checked);
  };

  return <>
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    }}>
      <div style={{ maxWidth: "400px" }}>
        <GroupBox label={"Details"}>
          <form>
            <label style={{ display: "flex", gap: "5px" }}>Admin: <input type="checkbox" disabled={!currentUser || currentUser._id === value._id || !currentUser.isAdmin} checked={value.isAdmin || false} readOnly={!!currentUser && !currentUser.isAdmin} onChange={onAdminChange} /></label>
            <label>Username:</label>
            <input readOnly={true} type="text" value={value.username} className="field" />
            <label>Date Joined:</label>
            <DateViewer value={value.createdAt ?? new Date(0)} />
          </form>
        </GroupBox>
      </div>
    </div>
  </>;
}

