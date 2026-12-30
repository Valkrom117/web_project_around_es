import { Popup } from "./Popup.js";

export type SubmitForm<T> = (data: T) => void;

export class PopupWithForm<T> extends Popup {
  private handleSubmitForm: SubmitForm<T>;
  private inputs!: NodeListOf<HTMLInputElement>;
  private form!: HTMLFormElement;

  constructor(selector: string, handleSubmitForm: SubmitForm<T>) {
    super(selector);
    this.handleSubmitForm = handleSubmitForm;
    this.form = this.element.querySelector(".popup__form") as HTMLFormElement;
    this.inputs = this.form.querySelectorAll<HTMLInputElement>(".popup__input");
  }

  // Lleva un callback del envío del formulario al constructor (crea un tipo para esta función), así como el selector popup.

  private getInputValues(): T {
    // Almacena un método privado llamado getInputValues(), que recopila datos de todos los campos de entrada y devuelve un objeto tipado.
    const data: Record<string, string> = {};
    this.inputs.forEach((item) => {
      data[item.name] = item.value;
    });
    return data as T;
  }

  setInputValues(data: T): void {
    const values = data as Record<string, string>;
    this.inputs.forEach((item) => {
      item.value = values[item.name];
    });
  }

  setEventListeners(): void {
    // Sobrescribe el método setEventListeners() para agregar al formulario un controlador de eventos submit (SubmitEvent).
    super.setEventListeners();
    this.form.addEventListener("submit", (event: SubmitEvent) => {
      event.preventDefault();
      this.handleSubmitForm(this.getInputValues());
    });
  }

  close(): void {
    // Sobrescribe el método padre close() para reiniciar el formulario una vez se cierre el popup.
    super.close();
    this.form.reset();
  }
}