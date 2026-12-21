import { setEventListeners, resetFormValidation } from "./validate.js";
let initialCards = [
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

// ================================================================
const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const editProfileForm = document.querySelector(".popup__form");
const editProfileNameInput = editProfileForm.querySelector(".popup__input_type_name");
const editProfileDescriptionInput = editProfileForm.querySelector(".popup__input_type_description");
const closeEditProfileButton = editProfileModal.querySelector(".popup__close");
const submitEditProfileButton = editProfileForm.querySelector(".popup__button");
// ================================================================
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
// ================================================================
const cardTemplate = document.querySelector("#card__template").content.querySelector(".card");
const cardContainer = document.querySelector(".cards__list");
const newCardButton = document.querySelector(".profile__add-button");
const newCardModal = document.querySelector("#new-card-popup");
const newCardForm = newCardModal.querySelector(".popup__form");
const newCardNameInput = newCardForm.querySelector(".popup__input_type_card-name");
const newCardUrlInput = newCardForm.querySelector(".popup__input_type_url");
const closeNewCardModalButton = newCardModal.querySelector(".popup__close");
const submitNewCardModalButton = newCardModal.querySelector(".popup__button");
// ================================================================
const imageModal = document.querySelector("#image-popup");
const closeImageModalButton = imageModal.querySelector(".popup__close");
const popupImage = imageModal.querySelector(".popup__image");
const popupCaption = imageModal.querySelector(".popup__caption");
// ================================================================

const editProfileInputs = [editProfileNameInput, editProfileDescriptionInput];
const newCardInputs = [newCardNameInput, newCardUrlInput];

function openModal (element) {
  element.classList.add("popup_is-opened");
  document.addEventListener("keyup", handleEscape);
}

function closeModal (element) {
  element.classList.remove("popup_is-opened");
  document.removeEventListener("keyup", handleEscape);
};

function fillProfileForm () {
  editProfileNameInput.value = profileTitle.textContent;
  editProfileDescriptionInput.value = profileDescription.textContent;
};

function handleOpenEditModal () {
  openModal(editProfileModal);
  fillProfileForm();
  resetFormValidation(editProfileInputs, editProfileForm, submitEditProfileButton);
};

function handleOpenCardModal () {
  openModal(newCardModal);
  newCardForm.reset();
  resetFormValidation(newCardInputs, newCardForm, submitNewCardModalButton);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  let nameInput = evt.target.querySelector(".popup__input_type_name")
  let jobInput = evt.target.querySelector(".popup__input_type_description")

  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = jobInput.value;
  closeModal(editProfileModal);
};

function getCardElement (data) {
  if (!data) {
    console.log("Error: no data passed to getCardElement method");
    return;
  }

  const cardElement = cardTemplate.cloneNode(true);
  const imageElement = cardElement.querySelector(".card__image");
  imageElement.src = data.link || "images/placeholder.jpg"
  imageElement.alt = data.name || "Sin titulo";
  imageElement.addEventListener("click", handleImageModalOpen);

  function handleImageModalOpen () {
    popupImage.src = imageElement.src;
    popupImage.alt = imageElement.alt;
    popupCaption.textContent = imageElement.alt;
    openModal(imageModal);
  }

  const nameElement = cardElement.querySelector(".card__title");
  nameElement.textContent = data.name || "Sin titulo";

  const likeButton = cardElement.querySelector(".card__like-button");
  likeButton.addEventListener("click", () => {
    likeButton.classList.toggle("card__like-button_is-active");
  });

  const deleteButton = cardElement.querySelector(".card__delete-button");
  deleteButton.addEventListener("click", () => {
    cardElement.remove();
  });

  return cardElement;
};

function renderCard (nameParam, linkParam, cardContainer) {
  cardContainer.prepend(getCardElement({name: nameParam, link: linkParam}));
};

function handleCardFormSubmit (event) {
  event.preventDefault();
  const newName = newCardForm.querySelector(".popup__input_type_card-name");
  const newImage = newCardForm.querySelector(".popup__input_type_url");

  renderCard(newName.value, newImage.value, cardContainer);
  closeModal(newCardModal);

};

editProfileButton.addEventListener("click", function() {
  // console.log("clicked on edit profile button");
  handleOpenEditModal();
});

closeEditProfileButton.addEventListener("click", function() {
  // console.log("clicked on close profile modal button");
  closeModal(editProfileModal);
});

editProfileForm.addEventListener("submit", handleProfileFormSubmit);

initialCards.forEach(card => {
  renderCard(card.name, card.link, cardContainer)

});

newCardButton.addEventListener("click", () => {
  handleOpenCardModal();
});

closeNewCardModalButton.addEventListener("click", () => {
  closeModal(newCardModal);
});

newCardForm.addEventListener("submit", handleCardFormSubmit);

closeImageModalButton.addEventListener("click", () => {
  closeModal(imageModal);
})


document.querySelectorAll(".popup").forEach(element => {
  element.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) {
      closeModal(element);
    }
  });
});

function handleEscape (event) {
  if (event.key === "Escape") {
    const modal = document.querySelector(".popup_is-opened");
    closeModal(modal);
  }
};

setEventListeners(editProfileInputs, editProfileForm, submitEditProfileButton);
setEventListeners(newCardInputs, newCardForm, submitNewCardModalButton);