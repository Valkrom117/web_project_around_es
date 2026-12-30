import { Card } from "../components/Card.js";
import type { CardData } from "../types/types.js";

export function createCardInstance(data: CardData, handleCardClick: () => void): HTMLElement {
  const card = new Card(data, "#card__template", handleCardClick);
  return card.generateCard();
}