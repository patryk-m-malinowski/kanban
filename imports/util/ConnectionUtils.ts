import { Meteor } from "meteor/meteor";
import { pomidorSettings } from "/imports/common/PomidorSettings";
var crypto = require("crypto");

export function getClientIpHash(connection: Meteor.Connection): string {
  let settings: any = pomidorSettings.proxy;
  let clientIp = settings.useRealIp ? connection.httpHeaders["x-real-ip"] : connection.httpHeaders["x-forwarded-for"]?.split(",")[0]?.trim();

  if (!clientIp) {
    throw new Meteor.Error("client-ip-not-found", `Could not determine client IP address. Headers: ${JSON.stringify(connection.httpHeaders)}, 
      clientAddress: ${connection.clientAddress}`);
  }

  //Hash the IP address to protect user privacy
  let hash = crypto.createHash("sha1");
  hash.update(clientIp);
  return hash.digest("hex");
}