import React from "react";
import { SubmittableDlg, SubmittableDlgApi } from "../util/dialog/SubmittableDlg";
import { useSubscribe, useTracker } from "meteor/react-meteor-data";
import type { PomidorUser } from "../../data/users/PomidorUser";
import { pomidorUsers } from "/imports/db/users/PomidorUsers";
import { useImperativeHandle, useRef } from "react";
import { DialogButtons } from "../util/dialog/DialogButtons";
import { UserField } from "../tasksEditor/UserField";

export interface SelectUserDlgApi {
  /**
   * @returns A promise that resolves to the selected user ID, or null if cancelled.
   */
  open(): Promise<string | null>;
}

/**
 * 
 * @returns A dialog which allows the user to select a user from the system
 */
export function SelectUserDlg({ myRef }: { myRef: React.MutableRefObject<SelectUserDlgApi | null> }) {
  let isLoading = useSubscribe("users.allUsers");
  let users: PomidorUser[] = useTracker(() => pomidorUsers.find({}).fetch());
  let dlgRef = useRef<SubmittableDlgApi<string> | null>(null);

  useImperativeHandle(myRef, () => {
    return {
      open: async () => {
        return await dlgRef.current!.open();
      }
    }
  });

  if (isLoading()) return null;
  return <SubmittableDlg<string> title="Select User" myRef={dlgRef}>
    <div className="flex flex-col gap-2.5">
      <div className="com-patrykmalinowski-pomidor-users-list overflow-y-scroll flex flex-col max-h-75">
        {
          users.map((user) => {
            return <div
              key={user._id}
              className="com-patrykmalinowski-pomidor-users-list__item flex cursor-pointer flex-col gap-1 p-1"
              onMouseDown={() => {
                dlgRef.current!.submit(user._id);
              }}
            >
              <UserField className="min-w-32" userId={user._id} showIcon={true} />
            </div>
          })
        }
      </div>
      <DialogButtons show={["cancel"]} onCancel={() => dlgRef.current!.submit(null)} />
    </div>
  </SubmittableDlg>;
}