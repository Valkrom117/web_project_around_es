import { Card } from "../components/Card.js";
export function createCardInstance(data, handleCardClick) {
    const card = new Card(data, "#card__template", handleCardClick);
    return card.generateCard();
}
