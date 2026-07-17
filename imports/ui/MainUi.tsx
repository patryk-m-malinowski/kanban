import { TasksEditor } from "/imports/ui/tasksEditor/TasksEditor";
import type { Page } from "./header/Page";
import { HeaderTabs } from "./header/HeaderTabs";
import { Meteor } from "meteor/meteor";
import UsersEditor from "/imports/ui/users/UsersEditor";
import MyProfileEditor from "/imports/ui/users/MyProfileEditor";
import { List, ShieldTwoTone, AccountCircle, Menu } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { HeaderLeft } from "./HeaderLeft";
import { HeaderMenu } from "./header/HeaderMenu";
import { useTracker } from "meteor/react-meteor-data";
import { ThemeSelector } from "/imports/ui/header/ThemeSelector";
import { ClickAwayListener } from "@mui/material";
import Tippy from "@tippyjs/react";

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
  let [showingMenu, setShowingMenu] = useState(false);

  useEffect(() => setShowingMenu(false), [selectedPage]); // close menu when page changes
  const user = useTracker(() => Meteor.user());


  let username = user?.username ?? "Spectator";

  function onChangeSelectedPage(page: Page) {
    setShowingMenu(false);
    setSelectedPage(page);
  }

  return (
    <div className="com-patrykmalinowski-avocado-web-app flex flex-col max-h-full">
      <div className="com-patrykmalinowski-pomidor-header">
        <HeaderLeft username={username} />
        <div className="flex gap-1">
          <div className="hidden lg:block h-full">
            <HeaderTabs pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
          </div>
          <ClickAwayListener onClickAway={() => setShowingMenu(false)}>
            <div className="flex lg:hidden items-center justify-center h-full" onClick={() => setShowingMenu(!showingMenu)}>
              <Menu />
            </div>
          </ClickAwayListener>
          <Tippy content="Select theme">
            <div className="com-patrykmalinowski-pomidor-header-theme-selector flex justify-stretch items-stretch">
              <ThemeSelector />
            </div>
          </Tippy>
        </div>
      </div>
      {
        showingMenu && <HeaderMenu pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={onChangeSelectedPage} />
      }
      {
        Object.entries(PAGES).map(([id, page]) => {
          let Component = page.component;
          return <div key={id} className="com-patrykmalinowski-pomidor-page" hidden={page !== selectedPage}>
            <Component />
          </div>
        })
      }
      <div id="window-portal"></div>
    </div>
  );
};

export default MainUi;
