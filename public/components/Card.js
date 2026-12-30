export class Card {
    name;
    link;
    selector;
    element;
    handleCardClick;
    constructor({ name, link }, selector, handleCardClick) {
        this.name = name;
        this.link = link;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content
            .querySelector(".card")
            .cloneNode(true);
        return cardElement;
    }
    setEventListener() {
        const likeButton = this.element.querySelector(".card__like-button");
        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle("card__like-button_is-active");
        });
        const deleteButton = this.element.querySelector(".card__delete-button");
        deleteButton.addEventListener("click", () => {
            this.element.remove();
        });
        const imageElement = this.element.querySelector(".card__image");
        imageElement.addEventListener("click", this.handleCardClick);
    }
    generateCard() {
        this.element = this.getTemplate();
        const cardImage = this.element.querySelector(".card__image");
        const cardTitle = this.element.querySelector(".card__title");
        cardImage.src = this.link;
        cardImage.alt = this.name;
        cardTitle.textContent = this.name;
        this.setEventListener();
        return this.element;
    }
}
