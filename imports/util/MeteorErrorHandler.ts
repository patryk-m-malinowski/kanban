let errorCallbacks: ((msg: string, ...data: any | undefined) => void)[] = [];

//Monkey patch console.log to call errorCallbacks when an error is logged
let patched = false;
if (patched) {
  throw new Error("MeteorErrorHandler already patched");
}

{
  let log = console.log;
  console.log = function (msg, ...args) {
    log.call(console, msg, ...args);

    if (msg.toLowerCase().includes("error")) {
      errorCallbacks.forEach(cb => cb(msg, ...args));
    }
  };

  let error = console.error;
  console.error = function (msg, ...args) {
    error.call(console, msg, ...args);

    errorCallbacks.forEach(cb => cb(msg, ...args));
  };

  patched = true;
}

export function addHandler(cb: (msg: string, ...data: any) => void) {
  errorCallbacks.push(cb);
}