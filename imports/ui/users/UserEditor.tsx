import { Meteor } from "meteor/meteor";
import type { PomidorUser } from "../../data/users/PomidorUser";
import GroupBox from "/imports/ui/util/GroupBox";
import DateViewer from "/imports/ui/util/DateViewer";
import React, { useContext } from "react";
import { CheckBox } from "/imports/ui/util/CheckBox";

export const UserEditor = (props: { value: PomidorUser }) => {
  let { value } = props;
  let currentUser: PomidorUser | null = Meteor.user() as PomidorUser | null;

  const onAdminChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    Meteor.callAsync("users.updateUser", value._id, "isAdmin", evt.target.checked);
  };

  return <>
    <div className="flex flex-col gap-4">
      <div className="max-w-100">
        <GroupBox label="Details">
          <div className="com-patrykmalinowski-pomidor-form">
            <CheckBox label="Admin" disabled={!currentUser || currentUser._id === value._id || !currentUser.isAdmin} checked={value.isAdmin || false} readOnly={!!currentUser && !currentUser.isAdmin} onChange={onAdminChange} />
            <label>
              Username:
              <input readOnly={true} type="text" value={value.username} />
            </label>
            <label>
              Date Joined:
              <DateViewer value={value.createdAt ?? new Date(0)} />
            </label>
          </div>
        </GroupBox>
      </div>
    </div>
  </>;
}

