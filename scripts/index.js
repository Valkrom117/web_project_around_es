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

initialCards.forEach(card => {
  console.log(card.name);

});

const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const editProfileForm = document.querySelector(".popup__form");
const nameField = editProfileForm.querySelector(".popup__input_type_name");
const descriptionField = editProfileForm.querySelector(".popup__input_type_description");
const closeEditProfileButton = editProfileModal.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

function openModal (element) {
  element.classList.add("popup_is-opened");
}

function closeModal (element) {
  element.classList.remove("popup_is-opened");
};

function fillProfileForm () {
  nameField.value = profileTitle.textContent;
  descriptionField.value = profileDescription.textContent;
};

function handleOpenEditModal () {
  openModal(editProfileModal);
  fillProfileForm();
};

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  let nameInput = evt.target.querySelector(".popup__input_type_name")
  let jobInput = evt.target.querySelector(".popup__input_type_description")

  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = jobInput.value;
  closeModal(editProfileModal);
};

editProfileButton.addEventListener("click", function() {
  console.log("clicked on edit profile button");
  handleOpenEditModal();
});

closeEditProfileButton.addEventListener("click", function() {
  console.log("clicked on close profile modal button");
  closeModal(editProfileModal);
});

editProfileForm.addEventListener("submit", handleProfileFormSubmit);