function toggleButtonState (button, inputs) {
  const allValid = Array.from(inputs).every(input =>
    input.validity.valid);
    button.disabled = !allValid;
}

function showInputError  (inputElement, errorMessage , form) {
  const errorElement = form.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.add("popup__input_type_error");
  errorElement.textContent = errorMessage;
  errorElement.classList.add("popup__error_visible");
}

function hideInputError (inputElement, form) {
  const errorElement = form.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.remove("popup__input_type_error");
  errorElement.textContent = "";
  errorElement.classList.remove("popup__error_visible");
};

export function setEventListeners (inputList, form, button) {
  inputList.forEach(input => {
    input.addEventListener("input", () => {
      if (!input.validity.valid) {
        showInputError(input, input.validationMessage, form);
      } else {
        hideInputError(input, form);
      }
      toggleButtonState(button, inputList);
    });
  });
}

export function resetFormValidation (inputList, form, button) {
  inputList.forEach(input => {
    hideInputError(input, form);
  });
  toggleButtonState(button, inputList);
};