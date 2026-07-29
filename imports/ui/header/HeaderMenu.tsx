import type { Page } from "./Page";
import React from "react";

interface Props {
  selectedPage: string;
  pages: Record<string, Page>;
  onChangeSelectedPage: (pageId: string) => void;
}

export function HeaderMenu(props: Props) {
  return <div className="relative z-1000">
    <div className="com-patrykmalinowski-pomidor-headermenu absolute w-screen">
      {
        Object.entries(props.pages).map(([id, page]) => {
          let classname = "com-patrykmalinowski-pomidor-headermenu__tab-button";
          if (props.selectedPage == id) {
            classname += ` ${classname}--selected`;
          }
          return <div
            key={id}
            className={classname + " flex w-full items-center justify-center gap-1 p-1"}
            onMouseDown={() => props.onChangeSelectedPage(id)}
          >
            <page.icon
              className="text-[1.5rem]"
            />
            <p>{page.title}</p>
          </div>
        })
      }
    </div>
  </div>
}