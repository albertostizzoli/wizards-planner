import type { House } from "../types/task";

interface HouseInfo {
  name: string;
  traits: string;
  crest: string;
  commonRoom: string;
}

// Dati delle quattro Case di Hogwarts
export const houses: Record<House, HouseInfo> = {
  Gryffindor: {
    name: "Grifondoro",
    traits: "Coraggio e audacia",
    crest: "/images/magic/gryffindor.webp",
    commonRoom: "/images/hogwarts-houses/gryffindor.jpg",
  },
  Slytherin: {
    name: "Serpeverde",
    traits: "Ambizione e astuzia",
    crest: "/images/magic/slytherin.webp",
    commonRoom: "/images/hogwarts-houses/slytherin.jpg",
  },
  Hufflepuff: {
    name: "Tassorosso",
    traits: "Lealtà e pazienza",
    crest: "/images/magic/hufflepuff.webp",
    commonRoom: "/images/hogwarts-houses/hufflepuff.jpg",
  },
  Ravenclaw: {
    name: "Corvonero",
    traits: "Ingegno e saggezza",
    crest: "/images/magic/ravenclaw.webp",
    commonRoom: "/images/hogwarts-houses/ravenclaw.jpg",
  },
};

const STORAGE_KEY = "marauders-list:house";

// La Casa scelta resta salvata anche ricaricando la pagina
export function loadHouse(): House | null {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved && Object.hasOwn(houses, saved) ? (saved as House) : null;
}

export function saveHouse(house: House) {
  localStorage.setItem(STORAGE_KEY, house);
}
