import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
    }
    open(data) {
        if (!data) {
            return;
        }
        ;
        const image = this.element.querySelector(".popup__image");
        const caption = this.element.querySelector(".popup__caption");
        image.src = data.link;
        image.alt = data.name;
        caption.textContent = data.name;
        super.open();
    }
}
