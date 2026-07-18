import { TasksEditor } from "/imports/ui/tasksEditor/TasksEditor";
import type { Page } from "./header/Page";
import UsersEditor from "/imports/ui/users/UsersEditor";
import MyProfileEditor from "/imports/ui/users/MyProfileEditor";
import { List, ShieldTwoTone, AccountCircle, Menu } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { HeaderMenu } from "./header/HeaderMenu";

import { createPortal } from "react-dom";
import { HeaderTabs } from "/imports/ui/header/HeaderTabs";
import { useHeaderApi } from "/imports/ui/header/HeaderApiProvider";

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
  let { menuElem, headerRightElem } = useHeaderApi();
  let [selectedPage, setSelectedPage]: [Page, any] = useState(PAGES.tasks);
  let [showingMenu, setShowingMenu] = useState(false);

  useEffect(() => setShowingMenu(false), [selectedPage]); // close menu when page changes

  function onChangeSelectedPage(page: Page) {
    setShowingMenu(false);
    setSelectedPage(page);
  }

  function renderHeaderRight() {
    return <>
      <div className="hidden lg:block h-full">
        <HeaderTabs pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={setSelectedPage} />
      </div>
      <div className="flex lg:hidden items-center justify-center h-full" onClick={() => setShowingMenu(!showingMenu)}>
        <Menu />
      </div>
    </>;
  }

  return (
    <>
      {
        headerRightElem && createPortal(renderHeaderRight(), headerRightElem)
      }
      {
        showingMenu && menuElem && createPortal(<HeaderMenu pages={PAGES} selectedPage={selectedPage} onChangeSelectedPage={onChangeSelectedPage} />, menuElem)
      }
      {
        Object.entries(PAGES).map(([id, page]) => {
          let Component = page.component;
          return <div key={id} className="com-patrykmalinowski-pomidor-page" hidden={page !== selectedPage}>
            <Component />
          </div>
        })
      }
    </>
  );
};

export default MainUi;
