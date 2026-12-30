export interface FormConfig {
  inputSelector: string;
  submitSelector: string;
  disableButtonAttribute: string;
  inputErrorStyle: string;
  displayErrorMessageStyle: string;
}

export interface CardData {
  name: string;
  link: string;
}

export interface UserData {
  name: string;
  description: string;
}

export interface UserSelectors {
  nameSelector: string;
  descriptionSelector: string;
}