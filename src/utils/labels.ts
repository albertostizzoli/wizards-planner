import type { Priority, TaskCategory } from "../types/task";

// I valori nei dati restano in inglese, qui ci sono i testi mostrati a video
export const categoryLabels: Record<TaskCategory, string> = {
  "Potions": "Pozioni",
  "Charms": "Incantesimi",
  "Herbology": "Erbologia",
  "Transfiguration": "Trasfigurazione",
  "Defense Against the Dark Arts": "Difesa contro le Arti Oscure",
  "Care of Magical Creatures": "Cura delle Creature Magiche",
  "Divination": "Divinazione",
  "Ancient Runes": "Antiche Rune",
  "Arithmancy": "Aritmanzia",
  "Muggle Studies": "Babbanologia",
  "Astronomy": "Astronomia",
  "Quidditch": "Quidditch",
  "Other": "Altro",
};

export const priorityLabels: Record<Priority, string> = {
  low: "Bassa",
  medium: "Media",
  high: "Alta",
};
