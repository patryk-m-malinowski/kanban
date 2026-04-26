import type { Page } from "./Page";
import React from "react";

interface Props {
  selectedPage: Page;
  pages: Record<string, Page>;
  iconWidth?: number;
  onChangeSelectedPage: (page: Page) => void;
}

export const HeaderTabs = (props: Props) => {
  return <div className="header-tabs" style={{ height: "100%", display: "flex" }}>
    {
      Object.entries(props.pages).map(([id, page]) => {
        let classname = "header-tab-button";
        if (props.selectedPage == page) {
          classname += " selected";
        }
        return <div
          key={id}
          className={classname}
          onMouseDown={() => props.onChangeSelectedPage(page)}
          style={{ display: "flex", justifyContent: "center", width: page.title ? "150px" : "50px", minHeight: "50px", alignItems: "center" }}
        >
          <page.icon
            style={{ fontSize: "2rem" }}
          />
          {page.title && <span style={{ width: "5px" }}></span>}
          {page.title}
        </div>
      })
    }
  </div>;
}
