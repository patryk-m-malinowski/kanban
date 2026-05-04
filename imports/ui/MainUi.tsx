import { TasksEditor } from "/imports/ui/tasksEditor/TasksEditor";
import type { Page } from "./header/Page";
import { HeaderTabs } from "./header/HeaderTabs";
import { Meteor } from "meteor/meteor";
import UsersEditor from "/imports/ui/users/UsersEditor";
import MyProfileEditor from "/imports/ui/users/MyProfileEditor";
import { List, ShieldTwoTone, AccountCircle, Menu } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { HeaderLeft } from "./HeaderLeft";
import { useNavigate } from "react-router";
import { HeaderMenu } from "./header/HeaderMenu";
import { useTracker } from "meteor/react-meteor-data";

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
    title: "Me",
    component: MyProfileEditor
  }
};

export const MainUi = () => {
  let [selectedPage, setSelectedPage]: [Page | null, any] = useState(PAGES.tasks);

  let navigate = useNavigate();
  let [showingMenu, setShowingMenu] = useState(false);

  useEffect(() => setShowingMenu(false), [selectedPage]); // close menu when page changes

  const user = useTracker(() => Meteor.user());
  if (user === null) {
    queueMicrotask(() => navigate("/")); // redirect to login page if not logged in
    return null;
  }


  let username = user?.username ?? null;

  return (
    <div className="web-app" style={{ display: "flex", flexDirection: "column", maxHeight: "100%" }}>
      <div className="header">
        <HeaderLeft username={username} />
        <div className="display-desktop">
          <HeaderTabs pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
        </div>
        <div className="display-mobile">
          <div style={{ padding: "5px" }} onClick={() => setShowingMenu(!showingMenu)} ><Menu /></div>
        </div>
      </div>
      {
        showingMenu && <HeaderMenu pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
      }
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
