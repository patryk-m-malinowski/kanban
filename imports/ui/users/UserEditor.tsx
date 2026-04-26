import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";
export let value: User;
import GroupBox from "/imports/ui/util/GroupBox";
import DateViewer from "/imports/ui/util/DateViewer";
import { useContext } from "react";
import { CommonDialogsContext } from "../util/dialog/CommonDialogs";
import { Masks } from "@mui/icons-material";

export const UserEditor = (props: { value: User }) => {
  let { value } = props;
  let dlgContext = useContext(CommonDialogsContext);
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
            let choice = await dlgContext.showConfirm(
              "Are you sure you want to impersonate this user?",
            );
            if (!choice) return;

            //@ts-ignore because typescript does not know about the property connection (Meteor bug)
            Meteor.connection.setUserId(value._id);
            Meteor.call("users.impersonate", value._id);
          }}>
          <Masks />Impersonate
        </button>
      </div>
      <div style={{ maxWidth: "400px" }}>
        <GroupBox label={"Details"}>
          <div className="form">
            <p>Is Administrator?</p>
            <p>Username:</p>
            <input readOnly={true} type="text" value={value.emails?.[0]?.address} className="field" />
            <p>Date Joined:</p>
            <DateViewer value={value.profile.dateJoined} />
          </div>
        </GroupBox>
      </div>
    </div>
  </>;
}

