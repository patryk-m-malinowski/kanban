import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
export let value: User;
import GroupBox from "/imports/ui/util/GroupBox";
import DateViewer from "/imports/ui/util/DateViewer";
import React, { useContext } from "react";
import { CommonDialogsApi, CommonDialogsContext } from "../util/dialog/CommonDialogs";
import { AdminPanelSettings } from "@mui/icons-material";

export const UserEditor = (props: { value: User }) => {
  let { value } = props;
  let dlgContext: CommonDialogsApi = useContext(CommonDialogsContext);
  let currentUser: Meteor.User | null = Meteor.user();
  return <>
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    }}>
      <div className="toolbar">
        <button
          disabled={!!(currentUser && props.value._id === currentUser._id)}
          onClick={async () => {
            let choice = await dlgContext.showConfirmation("Impersonate User",
              "Are you sure you want to impersonate this user?",
            );
            if (!choice) return;

            //@ts-ignore because typescript does not know about the property connection (Meteor bug)
            Meteor.connection.setUserId(value._id);
            Meteor.call("users.impersonate", value._id);
          }}>
          <AdminPanelSettings />Impersonate
        </button>
      </div>
      <div style={{ maxWidth: "400px" }}>
        <GroupBox label={"Details"}>
          <form>
            <label>Username:</label>
            <input readOnly={true} type="text" value={value.emails?.[0]?.address} className="field" />
            <label>Date Joined:</label>
            <DateViewer value={value.profile.dateJoined} />
          </form>
        </GroupBox>
      </div>
    </div>
  </>;
}

