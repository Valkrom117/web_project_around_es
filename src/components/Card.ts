import type { CardData } from "../types/types.js";

export class Card {
  private name: string;
  private link: string;
  private selector: string;
  private element!: HTMLElement;
  handleCardClick: () => void;

  constructor({name, link}: CardData, selector: string, handleCardClick: () => void) {
    this.name = name;
    this.link = link;
    this.selector = selector;
    this.handleCardClick = handleCardClick;
  }
  private getTemplate(): HTMLElement {
    const cardTemplate = document.querySelector(this.selector) as HTMLTemplateElement;
    const cardElement = cardTemplate.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;

    return cardElement;
  }

  private setEventListener() {
    const likeButton = this.element.querySelector(".card__like-button") as HTMLButtonElement;
    likeButton.addEventListener("click", () => {
      likeButton.classList.toggle("card__like-button_is-active");
    });
    const deleteButton = this.element.querySelector(".card__delete-button") as HTMLButtonElement;
      deleteButton.addEventListener("click", () => {
        this.element.remove();
    });
    const imageElement = this.element.querySelector(".card__image") as HTMLImageElement;
    imageElement.addEventListener("click", this.handleCardClick);
  }

  generateCard(): HTMLElement {
    this.element = this.getTemplate();

    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;
    const cardTitle = this.element.querySelector(".card__title") as HTMLElement;

    cardImage.src = this.link;
    cardImage.alt = this.name;
    cardTitle.textContent = this.name;

    this.setEventListener()

    return this.element;
  }

}