import type { CardData, FormConfig } from "../types/types.js";

export const defaultFormConfig: FormConfig = {
  inputSelector: ".popup__input",
  submitSelector: ".popup__button",
  disableButtonAttribute: "disabled",
  inputErrorStyle: "popup__input_type_error",
  displayErrorMessageStyle: "popup__error_visible",
};

export const initialCards: CardData[] = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg"
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg"
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg"
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg"
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg"
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg"
  }
];

export const profileForm = document.querySelector("#edit-profile-form") as HTMLFormElement;
export const cardForm = document.querySelector("#new-card-form") as HTMLFormElement;
export const editProfileButton = document.querySelector(".profile__edit-button") as HTMLButtonElement;
export const newCardButton = document.querySelector(".profile__add-button") as HTMLButtonElement;