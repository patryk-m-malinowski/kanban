import React from 'react';
import { useMethodCallsState } from '../../client/MethodCallsState';
import { Check, HourglassTop, Save } from '@mui/icons-material';

export function SaveIndicator() {
  let { pendingCalls } = useMethodCallsState();
  let Icon = pendingCalls ? HourglassTop : Check;
  return <div className="flex gap-1 items-center text-sm">
    <div className="inline-flex relative w-8">
      <Save />
      <Icon
        sx={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,1))", }}
        className="absolute left-2.5 top-0.75"
      />
    </div>
    <p>{pendingCalls ? "Saving..." : "All changes saved"}</p>
  </div>;
}