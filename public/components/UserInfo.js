export class UserInfo {
    nameElement;
    descriptionElement;
    constructor(selectors) {
        this.nameElement = document.querySelector(selectors.nameSelector);
        this.descriptionElement = document.querySelector(selectors.descriptionSelector);
    }
    getUserInfo() {
        const nameValue = this.nameElement.textContent;
        const descriptionValue = this.descriptionElement.textContent;
        return { name: nameValue, description: descriptionValue };
    }
    setUserInfo(data) {
        this.nameElement.textContent = data.name;
        this.descriptionElement.textContent = data.description;
    }
}
