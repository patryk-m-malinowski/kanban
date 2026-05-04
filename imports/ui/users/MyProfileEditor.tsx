
/**
 * A component that allows the user to edit a system user's details.
 * TODO do we even need this?
 */
import { Meteor } from "meteor/meteor";
import UserProfileEditor from "./UserProfileEditor";
import React from "react";
import { Link } from "react-router";

export const MyProfileEditor = () => {
  let user = Meteor.user();

  return <div className="box" style={{ overflow: "scroll", padding: "5px" }}>
    <div style={{ height: "100%" }}>
      {user ? <UserProfileEditor value={user} /> : <p>You are a spectator. <Link to="/">Click here to log in.</Link></p>}

    </div>
  </div >
}

export default MyProfileEditor;