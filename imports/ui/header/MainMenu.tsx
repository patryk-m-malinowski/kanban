import type { Page } from "./Page";

let mainMenu: ContextMenu;
export let pages: Page[];
export let selectedPage: Page | null;

export const MainMenu = () => {
  return (<>
    <button className="main-menu-button" style={{ maxHeight: "100%" }} onClick={(e) => mainMenu.show(e)}>
      <Menu />
    </button>
    {/* <ContextMenu bind:this={mainMenu}>
      {#each pages as page (page._id)}
      <div className={selectedPage == page ? "selected" : ""}>
        <Item ={() => (selectedPage = page)}>
          {page.title}
        </Item>
      </div>
      {/each}
    </ContextMenu> */}
  </>)
};
