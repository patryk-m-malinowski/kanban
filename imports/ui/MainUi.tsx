import { TasksEditor } from "/imports/ui/tasksEditor/TasksEditor";
import type { Page } from "./header/Page";
import { HeaderTabs } from "./header/HeaderTabs";
import { Meteor } from "meteor/meteor";
import UsersEditor from "/imports/ui/users/UsersEditor";
import MyProfileEditor from "/imports/ui/users/MyProfileEditor";
import { List, Shield, AccountCircle } from "@mui/icons-material";
import React, { useState } from "react";
import { HeaderLeft } from "./HeaderLeft";

const PAGES: Record<string, Page> = {
  tasks: { title: "Tasks", icon: List, component: TasksEditor },
  users: {
    icon: Shield,
    title: "Admin",
    component: UsersEditor,
  },
  myProfile: {
    icon: AccountCircle,
    title: "Profile",
    component: MyProfileEditor
  }
};

export const MainUi = () => {
  let [selectedPage, setSelectedPage]: [Page | null, any] = useState(PAGES.tasks);
  let username = Meteor.user()?.username ?? null;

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
