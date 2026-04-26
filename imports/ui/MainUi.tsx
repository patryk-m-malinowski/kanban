import { TasksEditor } from "/imports/ui/tasksEditor/TasksEditor";
import type { Page } from "./header/Page";
import { HeaderTabs } from "./header/HeaderTabs";
import { Meteor } from "meteor/meteor";
import UsersEditor from "/imports/ui/users/UsersEditor";
import MyProfileEditor from "/imports/ui/users/MyProfileEditor";
import { List, ShieldTwoTone, AccountCircle } from "@mui/icons-material";
import React, { useState } from "react";
import { HeaderLeft } from "./HeaderLeft";
import { useNavigate } from "react-router";

const PAGES: Record<string, Page> = {
  tasks: {
    title: "Tasks",
    icon: List,
    component: TasksEditor
  },
  users: {
    icon: ShieldTwoTone,
    title: "Admin",
    component: UsersEditor,
  },
  myProfile: {
    icon: AccountCircle,
    component: MyProfileEditor
  }
};

export const MainUi = () => {
  let [selectedPage, setSelectedPage]: [Page | null, any] = useState(PAGES.tasks);

  const user = Meteor.user();

  let navigate = useNavigate();
  if (user === null) {
    queueMicrotask(() => navigate("/")); // redirect to login page if not logged in
    return null;
  }

  let username = user?.username ?? null;

  if (username === undefined) {
    return null;
  }

  return (
    <div id="app" style={{ display: "flex", flexDirection: "column", maxHeight: "100%" }} className="container">
      <div className="header">
        <HeaderLeft username={username} />
        <div className="display-desktop">
          <HeaderTabs pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
        </div>
        {/* <div className="display-mobile">
          <div className="mainmenu-container" style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            padding: "10px"
          }}>
            <MainMenu pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
          </div>
        </div> TODO fix this*/}
      </div>
      {
        Object.entries(PAGES).map(([id, page]) => {
          let Component = page.component;
          return <div key={id} className="page" hidden={page !== selectedPage}>
            <Component />
          </div>
        })
      }
    </div>
  );
};

export default MainUi;
