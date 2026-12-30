import { cardForm, defaultFormConfig, editProfileButton, initialCards, newCardButton, profileForm } from "./utils/constants.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { UserInfo } from "./components/UserInfo.js";
import { createCardInstance } from "./utils/utils.js";
import { FormValidator } from "./components/FormValidator.js";
import type { CardData, UserData } from "./types/types.js";

const user = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
});
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();
const profilePopup = new PopupWithForm<UserData>("#edit-popup", (data) => {
  user.setUserInfo(data);
  profilePopup.close();
});
profilePopup.setEventListeners();
const profileFormValidator = new FormValidator(defaultFormConfig, profileForm);
profileFormValidator.enableValidation();

const defaultCardList = new Section<CardData>(
  {
    data: initialCards,
    renderer: (item) => {
      const cardElement = createCardInstance(item, () => {
        imagePopup.open(item);
      });
      defaultCardList.addItem(cardElement);
    },
  },
  ".cards__list"
);
const cardPopup = new PopupWithForm<CardData>("#new-card-popup", (data) => {
  const newCardElement = createCardInstance(data, () => {
    imagePopup.open(data);
  });
  defaultCardList.addItem(newCardElement);
  cardPopup.close();
});
cardPopup.setEventListeners();
const cardFormValidator = new FormValidator(defaultFormConfig, cardForm);
cardFormValidator.enableValidation();

editProfileButton.addEventListener("click", () => {
  const currentUser = user.getUserInfo();
  profilePopup.setInputValues(currentUser);
  profileFormValidator.resetValidation();
  profilePopup.open();
});
newCardButton.addEventListener("click", () => {
  cardFormValidator.resetValidation();
  cardPopup.open();
});
defaultCardList.renderItems();