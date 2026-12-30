import type { FormConfig } from "../types/types.js";

export class FormValidator {
  private config: FormConfig;
  private element: HTMLFormElement;
  private inputs: NodeListOf<HTMLInputElement>;
  private button: HTMLButtonElement;

  constructor(config: FormConfig, element: HTMLFormElement) {
    //Tu constructor tiene dos parámetros. El primer parámetro es un objeto de configuración, y el segundo toma un elemento del formulario (HTMLFormElement) a validar.
    this.config = config;
    this.element = element;
    this.inputs = this.element.querySelectorAll<HTMLInputElement>(this.config.inputSelector);
    this.button = this.element.querySelector(this.config.submitSelector) as HTMLButtonElement;
  }

  private isFormValid(): boolean {
    return Array.from(this.inputs).every(input => input.validity.valid);
  }

  private toggleButtonState(): void {
    this.button.toggleAttribute(this.config.disableButtonAttribute, !this.isFormValid());
  }

  private setEventListeners(): void {
    this.inputs.forEach((input) => {
      input.addEventListener("input", (event: InputEvent) => {
        if (!input.validity.valid) {
          this.showInputError(input);
        } else {
          this.hideInputError(input);
        }
        this.toggleButtonState();
      });
    });
  }

  private showInputError(input: HTMLInputElement): void {
    const errorElement = this.element.querySelector(`#${input.id}-error`) as HTMLElement;
    input.classList.add(this.config.inputErrorStyle);
    errorElement.textContent = input.validationMessage;
    errorElement.classList.add(this.config.displayErrorMessageStyle);
  }

  private hideInputError(input: HTMLInputElement): void {
    const errorElement = this.element.querySelector(`#${input.id}-error`) as HTMLElement;
    input.classList.remove(this.config.inputErrorStyle);
    errorElement.textContent = "";
    errorElement.classList.remove(this.config.displayErrorMessageStyle);
  }

  enableValidation(): void {
    //Tiene un método público enableValidation(), que activa la validación del formulario.
    this.setEventListeners();
  }

  resetValidation(): void {
    //Tiene un método público resetValidation(), que limpia los errores visuales de los inputs y actualiza el estado del botón de envío. Utilizarás este método para reiniciar el estado del formulario cada vez que el usuario abra un modal.
    this.inputs.forEach((input) => {
      this.hideInputError(input);
    });
    this.toggleButtonState();
  }
}