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
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { useLocation, useNavigate } from "react-router";

const PAGES: Record<string, Page> = {
  tasks: {
    title: "Tasks",
    icon: List,
    component: TasksEditor
  },
  users: {
    icon: ShieldTwoTone,
    title: "Users",
    component: UsersEditor,
  },
  me: {
    icon: AccountCircle,
    title: "Me",
    component: MyProfileEditor
  }
};

function getPageFromPathname(pathname: string): string | null {
  let match = pathname.match(/^\/app\/([^\/]+)/);
  let ids = Object.keys(PAGES);
  let page = match?.[1] ?? "";
  if (!ids.includes(page)) {
    return null;
  }
  return page;
}

export const MainUi = () => {
  let { menuElem, headerRightElem } = useHeaderApi();
  let location = useLocation();
  let navigate = useNavigate();
  let lastSelectedPage = window.localStorage.getItem("pomidor.selectedPage");
  let selectedPage = getPageFromPathname(location.pathname);

  useEffect(() => {
    if (!selectedPage) {
      navigate("/app/" + (lastSelectedPage || "tasks"));
    }
    window.localStorage.setItem("pomidor.selectedPage", selectedPage!);
  }, [selectedPage]);

  let [showingMenu, setShowingMenu] = useState(false);

  function onChangeSelectedPage(pageId: string) {
    setShowingMenu(false);
    navigate("/app/" + pageId);
  }

  function renderHeaderRight() {
    return <>
      <div className="hidden lg:block h-full">
        <HeaderTabs pages={PAGES} selectedPage={selectedPage!} onChangeSelectedPage={onChangeSelectedPage} />
      </div>
      <div className="flex lg:hidden items-center justify-center h-full" onClick={() => !showingMenu && setShowingMenu(true)}>
        <Menu />
      </div>
    </>;
  }

  function renderMenu() {
    return <ClickAwayListener onClickAway={() => setShowingMenu(false)}>
      <div>
        <HeaderMenu pages={PAGES} selectedPage={selectedPage!} onChangeSelectedPage={onChangeSelectedPage} />
      </div>
    </ClickAwayListener>;
  }

  if (!selectedPage) {
    return <p>Loading...</p>;
  }

  return (
    <>
      {
        headerRightElem && createPortal(renderHeaderRight(), headerRightElem)
      }
      {
        showingMenu && menuElem && createPortal(renderMenu(), menuElem)
      }
      {
        Object.entries(PAGES).map(([id, page]) => {
          let Component = page.component;
          return <div key={id} className="com-patrykmalinowski-pomidor-page" hidden={id !== selectedPage}>
            <Component />
          </div>
        })
      }
    </>
  );
};

export default MainUi;
