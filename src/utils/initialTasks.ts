import type { Task } from "../types/task";

export const initialTasks: Task[] = [
  {
    id: "1",
    title: "Studiare Pozioni",
    description: "Leggere il capitolo 5 - Professor Piton",
    category: "Potions",
    priority: "high",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Esercitarsi con gli incantesimi",
    description: "Provare Lumos e Wingardium Leviosa",
    category: "Charms",
    priority: "low",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Andare in biblioteca",
    description: "Cercare un libro sulle creature magiche",
    category: "Other",
    priority: "medium",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Preparare l'esame di Pozioni",
    description: "Studiare il capitolo 7",
    category: "Potions",
    priority: "medium",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Allenarsi al campo da Quidditch",
    description: "Migliorare le abilità di volo",
    category: "Quidditch",
    priority: "low",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];