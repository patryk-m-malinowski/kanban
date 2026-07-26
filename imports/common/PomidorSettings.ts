import { Meteor } from "meteor/meteor";

export interface PomidorSettings {
  public: {
    developer: {
      fullName: string;
      email: string;
      homepage: string;
    }
  }
}

export const pomidorSettings: PomidorSettings = Meteor.settings as PomidorSettings;