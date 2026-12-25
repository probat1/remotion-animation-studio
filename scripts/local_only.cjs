/**
 * Keeps the Studio private to this computer. `npm run dev` loads this first.
 *
 * Remotion's Studio can edit and delete project files, has no password, and listens on every
 * network connection. Without this, anyone on the same Wi-Fi could use it.
 */
const net = require("node:net");

const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (options, ...rest) {
  if (options && typeof options === "object" && options.port !== undefined)
    return listen.call(this, { ...options, host: "127.0.0.1" }, ...rest);
  if (typeof options === "number")
    return listen.call(this, { port: options, host: "127.0.0.1" }, ...rest.filter((x) => typeof x === "function"));
  return listen.call(this, options, ...rest);
};
