export interface Document {
  _id: string;
  _meta: {
    lastModified: {
      [key: string]: {
        user: string;
        time: number;
      };
    }
  }
}

export function setDefaultProperties(doc: Document): void {
  doc._meta = { lastModified: {} };
}