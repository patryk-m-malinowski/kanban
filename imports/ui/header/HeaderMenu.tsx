import type { Page } from "./Page";
import React from "react";

interface Props {
  selectedPage: Page;
  pages: Record<string, Page>;
  onChangeSelectedPage: (page: Page) => void;
}

export const HeaderMenu = (props: Props) => {
  return <div style={{ position: "relative" }}>
    <div className="headermenu" style={{ position: "absolute", width: "100vw" }}>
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
            style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "center", gap: "5px", padding: "5px" }}
          >
            <page.icon
              style={{ fontSize: "1.5rem" }}
            />
            <p>{page.title}</p>
          </div>
        })
      }
    </div>
  </div>
}