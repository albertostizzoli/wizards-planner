import type { Priority, Task } from "../types/task";

// Punti guadagnati completando una missione, in base alla priorità
export const pointsByPriority: Record<Priority, number> = {
  low: 10,
  medium: 20,
  high: 30,
};

// Punti necessari per riempire l'anello della Casa
export const HOUSE_GOAL = 100;

// Calcolati dalle missioni completate: se si riapre una missione, i punti tornano indietro
export function getHousePoints(tasks: Task[]) {
  return tasks
    .filter((task) => task.completed)
    .reduce((total, task) => total + pointsByPriority[task.priority], 0);
}
