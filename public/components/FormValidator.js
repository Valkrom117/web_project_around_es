export class FormValidator {
    config;
    element;
    inputs;
    button;
    constructor(config, element) {
        this.config = config;
        this.element = element;
        this.inputs = this.element.querySelectorAll(this.config.inputSelector);
        this.button = this.element.querySelector(this.config.submitSelector);
    }
    isFormValid() {
        return Array.from(this.inputs).every(input => input.validity.valid);
    }
    toggleButtonState() {
        this.button.toggleAttribute(this.config.disableButtonAttribute, !this.isFormValid());
    }
    setEventListeners() {
        this.inputs.forEach((input) => {
            input.addEventListener("input", (event) => {
                if (!input.validity.valid) {
                    this.showInputError(input);
                }
                else {
                    this.hideInputError(input);
                }
                this.toggleButtonState();
            });
        });
    }
    showInputError(input) {
        const errorElement = this.element.querySelector(`#${input.id}-error`);
        input.classList.add(this.config.inputErrorStyle);
        errorElement.textContent = input.validationMessage;
        errorElement.classList.add(this.config.displayErrorMessageStyle);
    }
    hideInputError(input) {
        const errorElement = this.element.querySelector(`#${input.id}-error`);
        input.classList.remove(this.config.inputErrorStyle);
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.displayErrorMessageStyle);
    }
    enableValidation() {
        this.setEventListeners();
    }
    resetValidation() {
        this.inputs.forEach((input) => {
            this.hideInputError(input);
        });
        this.toggleButtonState();
    }
}
