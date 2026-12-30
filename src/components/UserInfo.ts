import type { UserData, UserSelectors } from "../types/types.js";

export class UserInfo {
  private nameElement: HTMLElement;
  private descriptionElement: HTMLElement;

  constructor(selectors: UserSelectors) {
    // Lleva al constructor un objeto con los selectores de dos elementos (nombre del usuario y trabajo).
    this.nameElement = document.querySelector(selectors.nameSelector) as HTMLElement;
    this.descriptionElement = document.querySelector(selectors.descriptionSelector) as HTMLElement;
  }

  getUserInfo(): UserData {
    // Almacena un método público llamado getUserInfo(), que devuelve un objeto tipado con información sobre el usuario.
    const nameValue: string = this.nameElement.textContent;
    const descriptionValue: string = this.descriptionElement.textContent;

    return { name: nameValue, description: descriptionValue };
  }

  setUserInfo(data: UserData): void {
    // Almacena un método público llamado setUserInfo(), que toma los nuevos datos del usuario y los agrega en la página.
    this.nameElement.textContent = data.name;
    this.descriptionElement.textContent = data.description;
  }
}