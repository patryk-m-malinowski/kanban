
/**
 * A component that allows the user to edit a system user's details.
 * TODO do we even need this?
 */
import UserProfileEditor from "./UserProfileEditor";
import React from "react";
import { Link } from "react-router";
import * as PomidorUsers from '/imports/db/users/PomidorUsers';

export const MyProfileEditor = () => {
  let user = PomidorUsers.user();

  return <div className="box p-2">
    <div className="h-full">
      {user ? <UserProfileEditor value={user} /> : <p>You are a spectator. <Link to="/">Click here to log in.</Link></p>}
    </div>
  </div >
}

export default MyProfileEditor;