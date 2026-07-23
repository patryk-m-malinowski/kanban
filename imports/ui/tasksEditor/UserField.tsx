import React from "react";
import { AccountCircle } from "@mui/icons-material";
import { usePromise } from "/imports/client/util/UsePromise";
import { pomidorUsers } from "/imports/db/users/PomidorUsers";
import { PomidorUser } from "/imports/data/users/PomidorUser";

export function UserField(props: { userId: string, showIcon?: boolean }) {
  let { value: user } = usePromise<string, PomidorUser | null>(props.userId, () => pomidorUsers.findOneAsync(props.userId).then(u => u || null));
  let showIcon = props.showIcon ?? true;

  let text = user ? user.username
    : user === null ? `(deleted user) #${props.userId}`
      : "(loading...)";

  return (
    <div className="flex gap-1 items-center">
      {showIcon && <AccountCircle />}
      {text}
    </div>
  );
}