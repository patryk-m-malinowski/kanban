import React, { useContext } from 'react';
import { SaveIndicator } from './SaveIndicator';
import { useHeaderApiDispatch } from './HeaderApiProvider';
import { ThemeSelector } from "./ThemeSelector";
import { useMatch, useNavigate } from 'react-router';
import { CommonDialogsContext } from '../util/dialog/CommonDialogs';

export function Header({ username }: { username: string }) {
  let dispatch = useHeaderApiDispatch();
  let isApp = useMatch("/app/*")
  let dialogsApi = useContext(CommonDialogsContext);
  let navigate = useNavigate();

  async function onLogoClick() {
    if (isApp) {
      let confirm = await dialogsApi.showConfirmation("Go back to main page", "Are you sure you want to go back to the main page?");
      if (!confirm) return;
    }

    navigate("/");
  }
  return <>
    <div className="com-patrykmalinowski-pomidor-header">
      <div className="com-patrykmalinowski-pomidor-header-left overflow-hidden flex items-center gap-2.5">
        <div className="com-patrykmalinowski-pomidor-logo-with-text flex gap-2.5 items-center justify-center cursor-pointer" onClick={onLogoClick}>
          <div className="com-patrykmalinowski-pomidor-logo-in-box">
            <img src="/ltf-logo-64.jpg" alt="LTF Logo" className="com-patrykmalinowski-pomidor-logo-in-box__logo" />
          </div>
        </div>
        {isApp && username && <h3 className="com-patrykmalinowski-pomidor-header-left__welcome-text text-nowrap">
          <span className="hidden lg:inline">Welcome, {username}</span>
          <span className="lg:hidden">{username}</span>
        </h3>}
        {
          isApp && <>
            <div className="border-l border-l-white h-[80%]">
              {/* Separator*/}
            </div>
            <SaveIndicator />
          </>
        }
      </div>
      <div className="com-patrykmalinowski-pomidor-header__right flex gap-2 items-center">
        <div id="pomidor-portal-header-right" className="h-full" ref={node => dispatch({ headerRightElem: node as any })} >
        </div>
        <div className="border-l border-l-white h-[80%]">
          {/* Separator*/}
        </div>
        <div className="com-patrykmalinowski-pomidor-header-theme-selector flex justify-stretch items-stretch">
          <ThemeSelector />
        </div>
      </div>
    </div>
    <div ref={node => dispatch({ menuElem: node as any })} id="pomidor-portal-header-menu" ></div>
  </>;
}