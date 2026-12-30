export class Popup {
    selector;
    element;
    closeButton;
    constructor(selector) {
        this.selector = selector;
        this.element = document.querySelector(this.selector);
        this.closeButton = this.element.querySelector(".popup__close");
    }
    open() {
        this.element.classList.add("popup_is-opened");
        document.addEventListener("keyup", this.handleEscClose);
    }
    close() {
        this.element.classList.remove("popup_is-opened");
        document.removeEventListener("keyup", this.handleEscClose);
    }
    handleEscClose = (event) => {
        if (event.key === "Escape") {
            this.close();
        }
    };
    setEventListeners() {
        this.closeButton.addEventListener("click", () => { this.close(); });
        this.element.addEventListener("click", (event) => {
            if (event.currentTarget === event.target) {
                this.close();
            }
        });
    }
}
