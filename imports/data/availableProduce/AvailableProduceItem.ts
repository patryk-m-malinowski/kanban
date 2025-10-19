import { OPTIONS_LIST } from "./ProduceTypeOptions";
import { imagesCollection } from "/imports/db/availableProduce/ImagesCollection";
import type { Document } from "/imports/data/Document";

export interface AvailableProduceItem extends Document {
  /**
   * If null, customName must be set
   */
  produceId?: string;
  /**
   * If the user did not find their item in the list, they can give it a custom name
   */
  customName: string | null;
  /**
   * ID of the image in the imagesCollection
   */
  customImage: string | null;
  description: string;
  urgency: "low" | "medium" | "high";
}

export function getTitle(item: AvailableProduceItem): string {
  if (item.customName != null) return item.customName;

  let itemType = OPTIONS_LIST.find((o) => o.id === item.produceId);
  return itemType!.title;
}

export function getIcon(item: AvailableProduceItem): string {
  let image;

  if (!image && item.customImage) {
    image = imagesCollection.findOne(item.customImage);
    image = image ? image.link() : null;
    image = image ? image.replace(/^http:\/\/localhost:3000/, "") : null;
  }

  if (!image && item.produceId) {
    image = "availableProduce/thumbnails/" + item.produceId + "-512.jpg";
  }

  image ??= "/icons/no-image.png";
  return image;
}