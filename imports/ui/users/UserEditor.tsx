import { Meteor } from "meteor/meteor";
import React from "react";
import type { PomidorUser } from "../../data/users/PomidorUser";
import { CheckBox } from "/imports/ui/util/CheckBox";
import DateViewer from "/imports/ui/util/DateViewer";
import GroupBox from "/imports/ui/util/GroupBox";
import * as PomidorGlobals from "/imports/util/PomidorGlobals";
import * as PomidorUsers from '/imports/db/users/PomidorUsers';


export const UserEditor = (props: { value: PomidorUser }) => {
  let { value } = props;
  let currentUser = PomidorUsers.user();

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
              <DateViewer value={value.createdAt} />
            </label>
            <label>
              Last Logged In:
              <input type="text" readOnly value={PomidorGlobals.formatDate(value.lastLogin, true)} />
            </label>
          </div>
        </GroupBox>
      </div>
    </div>
  </>;
}

