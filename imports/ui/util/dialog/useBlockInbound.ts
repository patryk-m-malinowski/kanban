import { useEffect, useRef, useState } from "react";

/**
 * Hook which allows text input fields to ignore changes from the parent component when the user starts typing
 * until 2 seconds after the user stops typing.
 * 
 * This is needed because due to Meteor's design, as we type, the changes are sent to the server and then they backfire to the client,
 * overwriting what the user is typing.
 * 
 * @example
 * function TaskEditor({task, onChange}) {
 * ...
 *   let [title, setTitle] = useBlockInbound(task.title, value => onChange({title: value}));
 * 
 *   let [description, setDescription] = useBlockInbound(task.description, (value) => onChange?.(({ description: value })));
 * ...
 *   return (<div>
 *      <input value={title} onChange={evt => setTitle(evt.target.value)} />
 *     <textarea value={description} onChange={evt => setDescription(evt.target.value)} /> 
 *    </div>)
 * }
 * 
 * @param value The incoming value from the parent component
 * @param changeValue The callback to notify the parent component of changes. It is called every time the user types.
 * @returns A tuple with the internal value and the setter function for the internal value.
 * 
 */
export function useBlockInbound(value: string, changeValue?: (value: string) => void): [string, (value: string) => void] {
  let [internal, setInternal] = useState(value);
  let blocking = useRef(false);
  let timer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!blocking.current) {
      setInternal(value);
    }
  }, [value]);

  function onChangeInternal(value: string) {
    setInternal(value);
    blocking.current = true;
    if (timer.current) {
      clearTimeout(timer.current);
    }
    //@ts-ignore
    timer.current = setTimeout(() => {
      blocking.current = false;
      console.log("committing");
      setInternal(value);
    }, 2000);
    changeValue?.(value);
  }

  return [internal, onChangeInternal];
}
