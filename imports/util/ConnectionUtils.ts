import { Meteor } from "meteor/meteor";
var crypto = require("crypto");

export function getClientIpHash(connection: Meteor.Connection): string {
  let knownProxyCount = Meteor.settings.knownProxyCount || 0;
  let headers = connection.httpHeaders["x-forwarded-for"]?.split(",");
  let clientIp = headers[headers.length - 1 - knownProxyCount]?.trim();
  if (!clientIp && Meteor.settings.useClientIp) {
    clientIp = connection.clientAddress;
  }

  if (!clientIp) {
    throw new Meteor.Error("client-ip-not-found", "Could not determine client IP address.");
  }

  //Hash the IP address to protect user privacy
  let hash = crypto.createHash("sha1");
  hash.update(clientIp);
  return hash.digest("hex");
}