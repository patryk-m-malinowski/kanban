
/**
 * A component that allows the user to edit a system user's details.
 * TODO do we even need this?
 */
import { Meteor } from "meteor/meteor";
import UserProfileEditor from "./UserProfileEditor";
import React from "react";

export const MyProfileEditor = () => {
  let user = Meteor.user();

  return <div style={{ overflow: "scroll", padding: "5px" }}>
    <div className="box" style={{ height: "100%" }}>
      {user ? <UserProfileEditor value={user} /> : <p>No user logged in</p>}

    </div>
  </div >
}

export default MyProfileEditor;