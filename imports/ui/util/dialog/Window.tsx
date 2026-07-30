import { useEffect, useImperativeHandle, useRef, useState } from "react";
import React from "react";
import { createPortal } from "react-dom";

export interface WindowApi {
  open(): void;
  close(): void;
}

type WindowProps = {
  title: string;
  className?: string;
  children: React.ReactNode;
  initWidth?: string | number;
  initHeight?: string | number;
  isOpen?: boolean;
  myRef: React.Ref<WindowApi>;
  resizable?: boolean;
  draggable?: boolean;
  userCloseable?: boolean;
  onClose?: (e?: Event) => void;
};

export const Window = (props: WindowProps) => {
  let draggable = props.draggable ?? true;
  //PROPERTIES
  let windowRef: React.MutableRefObject<HTMLDivElement | null> = useRef(null);
  let dragState: React.MutableRefObject<DragState | null> = useRef(null);
  let [isOpen, setIsOpen] = useState(props.isOpen || false);
  let needsCenter: React.MutableRefObject<boolean> = useRef(false);
  let userCloseable = props.userCloseable ?? true;


  const resizeState: React.MutableRefObject<ResizeState | null> = useRef({
    isResizing: false,
    direction: null,
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
    startLeft: 0,
    startTop: 0,
  });

  //METHODS
  const onMouseDownHeader = (e: React.MouseEvent<HTMLDivElement>) => {
    let rect = windowRef.current!.getBoundingClientRect();

    dragState.current = {
      cursor2Window: {
        x: rect.left - e.clientX,
        y: rect.top - e.clientY
      }
    };


    document.addEventListener("mousemove", onDragMove);
    document.addEventListener("mouseup", onMouseUpHeader);
  };

  const onDragMove = (e: MouseEvent) => {
    let leftMax = window.innerWidth - windowRef.current!.offsetWidth;
    let topMax = window.innerHeight - windowRef.current!.offsetHeight;

    let left = e.clientX + dragState.current!.cursor2Window.x;
    let top = e.clientY + dragState.current!.cursor2Window.y;
    left = Math.max(0, Math.min(leftMax, left));
    top = Math.max(0, Math.min(topMax, top));
    windowRef.current!.style.left = `${left}px`;
    windowRef.current!.style.top = `${top}px`;
  };

  const onMouseUpHeader = () => {
    dragState.current = null;
    document.removeEventListener("mousemove", onDragMove);
    document.removeEventListener("mouseup", onMouseUpHeader);
  };

  const onResizeMove = (e: MouseEvent) => {
    let state = resizeState.current;
    if (process.env.NODE_ENV === "development") {
      if (!state?.isResizing) {
        throw new Error("Not resizing but received mouse move event");
      }
    }

    state = state!;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    let newWidth = state.startWidth;
    let newHeight = state.startHeight;
    let newLeft = state.startLeft;
    let newTop = state.startTop;

    if (state.direction!.includes("e")) {
      newWidth = state.startWidth + dx;
    }
    if (state.direction!.includes("s")) {
      newHeight = state.startHeight + dy;
    }
    if (state.direction!.includes("w")) {
      newWidth = state.startWidth - dx;
      newLeft = state.startLeft + dx;
    }
    if (state.direction!.includes("n")) {
      newHeight = state.startHeight - dy;
      newTop = state.startTop + dy;
    }

    Object.assign(windowRef.current!.style, {
      width: `${newWidth}px`,
      height: `${newHeight}px`,
      left: `${newLeft}px`,
      top: `${newTop}px`,
    });
  };

  const onResizeMouseUp = () => {
    resizeState.current!.isResizing = false;
    document.removeEventListener("mousemove", onResizeMove);
    document.removeEventListener("mouseup", onResizeMouseUp);
  };

  const onResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    let rect = windowRef.current!.getBoundingClientRect();
    let direction = getResizeDirection(e, rect);

    if (!direction) return;

    resizeState.current = {
      isResizing: true,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
      startLeft: rect.left,
      startTop: rect.top,
    };

    document.addEventListener("mousemove", onResizeMove);
    document.addEventListener("mouseup", onResizeMouseUp);
  };



  const onMouseMoveDialog = (e: React.MouseEvent<HTMLDivElement>) => {
    if (props.resizable) {
      const within = (value: number, target: number, tolerance: number) => Math.abs(value - target) < tolerance;
      let { top, left, bottom, right } = windowRef.current!.getBoundingClientRect();

      let cursor = "";

      if (within(e.clientY, top, EDGE_SIZE)) {
        cursor += "n";
      } else if (within(e.clientY, bottom, EDGE_SIZE)) {
        cursor += "s";
      }
      if (within(e.clientX, left, EDGE_SIZE)) {
        cursor += "w";
      } else if (within(e.clientX, right, EDGE_SIZE)) {
        cursor += "e";
      }
      windowRef.current!.style.cursor = cursor.length ? cursor + "-resize" : "default";
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && userCloseable) {
      setIsOpen(false);
      props.onClose?.(e);
    }
  }

  //INIT
  useEffect(() => {
    const toPx = (value: string | number): string => typeof value === "number" ? `${value}px` : value;
    if (!windowRef.current) return;
    windowRef.current!.style.width = props.initWidth ? toPx(props.initWidth) : "300px";
    windowRef.current!.style.height = props.initHeight ? toPx(props.initHeight) : "200px";
  }, [])

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
    } else {
      window.removeEventListener("keydown", onKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);


  const center = () => {
    const dialog = windowRef.current!;
    const left = (window.innerWidth - dialog.clientWidth) / 2;
    const top = (window.innerHeight - dialog.clientHeight) / 2;
    dialog.style.left = `${left}px`;
    dialog.style.top = `${top}px`;
  };

  const onWindowMount = (elem: HTMLDivElement) => {
    windowRef.current = elem;
    if (elem) {
      if (needsCenter.current) {
        center();
        needsCenter.current = false;
      }
    } else {
      needsCenter.current = false;
    }

  }

  //API
  useImperativeHandle(props.myRef, () => ({
    open() {
      setIsOpen(true);
      if (windowRef.current) {
        center();
      } else {
        needsCenter.current = true;
      }
    },
    close() {
      setIsOpen(false);
      props.onClose?.();
    }
  }));

  //RENDER
  const render = () => (<div className={"com-patrykmalinowski-avocado-window"} onMouseMove={onMouseMoveDialog}>
    <div className="com-patrykmalinowski-avocado-window__blocker fixed inset-0">
    </div>
    <div className={"com-patrykmalinowski-avocado-window__window absolute flex flex-col z-1000 " + props.className}
      ref={onWindowMount}
      onMouseDown={props.resizable ? onResizeMouseDown : undefined}>
      <div className="com-patrykmalinowski-avocado-window__header flex-none" style={{ cursor: draggable ? "move" : "default" }}
        onMouseDown={draggable ? onMouseDownHeader : undefined}>
        {props.title}
      </div>
      <div className="com-patrykmalinowski-avocado-window__content flex-1">
        {props.children}
      </div>
    </div>
  </div>);

  return (
    isOpen ? createPortal(render(), document.getElementById("window-portal")!) : null
  )
}

interface ResizeState {
  isResizing: boolean,
  direction: string | null,
  startX: number,
  startY: number,
  startWidth: number,
  startHeight: number,
  startLeft: number,
  startTop: number
}

interface DragState {
  /**
   * The vector of the window's top-left corner from the cursor position.
   */
  cursor2Window: {
    x: number,
    y: number
  }
}

const EDGE_SIZE = 8;

const getResizeDirection = (e: React.MouseEvent<HTMLDivElement>, rect: DOMRect) => {
  const { clientX, clientY } = e;

  const onLeft = clientX < rect.left + EDGE_SIZE;
  const onRight = clientX > rect.right - EDGE_SIZE;
  const onTop = clientY < rect.top + EDGE_SIZE;
  const onBottom = clientY > rect.bottom - EDGE_SIZE;

  if (onLeft && onTop) return "nw";
  if (onRight && onTop) return "ne";
  if (onLeft && onBottom) return "sw";
  if (onRight && onBottom) return "se";
  if (onLeft) return "w";
  if (onRight) return "e";
  if (onTop) return "n";
  if (onBottom) return "s";

  return null;
};

export default Window;