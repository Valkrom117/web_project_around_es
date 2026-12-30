export abstract class Popup {
  protected selector: string;
  protected element!: HTMLElement;
  protected closeButton!: HTMLButtonElement;

  constructor(selector: string) {
    this.selector = selector;
    this.element = document.querySelector(this.selector) as HTMLElement;
    this.closeButton = this.element.querySelector(".popup__close") as HTMLButtonElement;
  }

  open(): void {
    // Almacena los métodos públicos open()
    this.element.classList.add("popup_is-opened");
    document.addEventListener("keyup", this.handleEscClose);
  }

  close(): void {
    //  y close(), que abrirán y cerrarán el popup.
    this.element.classList.remove("popup_is-opened");
    document.removeEventListener("keyup", this.handleEscClose);
  }

  private handleEscClose = (event: KeyboardEvent): void => {
    // Almacena un método privado llamado handleEscClose(), que almacena la lógica para cerrar el popup al pulsar la tecla Esc (tipa el evento como KeyboardEvent).
    if (event.key === "Escape") {
      this.close();
    }
  };

  setEventListeners(): void {
    // Almacena un método público llamado setEventListeners(), que agrega un detector de eventos de click al icono para cerrar el popup y al área sombreada.
    this.closeButton.addEventListener("click", () => {
      this.close();
    });
    this.element.addEventListener("click", (event) => {
      if (event.currentTarget === event.target) {
        this.close();
      }
    });
  }
}