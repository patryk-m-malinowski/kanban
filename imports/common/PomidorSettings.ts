import { Meteor } from "meteor/meteor";

export interface PomidorSettings {
  public: {
    developer: {
      fullName: string;
      email: string;
      homepage: string;
    }
  },
  proxy: {
    knownProxyCount: number;
    useClientIp: boolean;
  }
}

export const pomidorSettings: PomidorSettings = Meteor.settings as PomidorSettings;