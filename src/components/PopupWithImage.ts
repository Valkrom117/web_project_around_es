import { CardData } from "../types/types.js";
import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup {

  constructor(selector: string) {
    super(selector);
  }

  open(data?: CardData): void {
    // Sobrescribe el método padre open(). En este método, debes añadir una imagen al popup y el correspondiente atributo src junto con una leyenda.
    if (!data) {
      return;
    }
    const image = this.element.querySelector(".popup__image") as HTMLImageElement;
    const caption = this.element.querySelector(".popup__caption") as HTMLParagraphElement;
    image.src = data.link;
    image.alt = data.name;
    caption.textContent = data.name;
    super.open();
  }
}