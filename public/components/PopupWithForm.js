import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    handleSubmitForm;
    inputs;
    form;
    constructor(selector, handleSubmitForm) {
        super(selector);
        this.handleSubmitForm = handleSubmitForm;
        this.form = this.element.querySelector(".popup__form");
        this.inputs = this.form.querySelectorAll(".popup__input");
    }
    getInputValues() {
        const data = {};
        this.inputs.forEach((item) => {
            data[item.name] = item.value;
        });
        return data;
    }
    setInputValues(data) {
        const values = data;
        this.inputs.forEach((item) => {
            item.value = values[item.name];
        });
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            this.handleSubmitForm(this.getInputValues());
        });
    }
    close() {
        super.close();
        this.form.reset();
    }
}
