import {
  Pet,
  PetSpecies,
  PetTemperament,
  ServiceType,
  SPECIES_DATA,
  TEMPERAMENT_DATA,
  SERVICE_DATA,
  PET_NAMES,
  Equipment,
} from "./petData";

const ALL_SPECIES: PetSpecies[] = [
  "orange_cat",
  "british_shorthair",
  "ragdoll",
  "siamese",
  "maine_coon",
  "corgi",
  "golden_retriever",
  "shiba",
  "poodle",
  "husky",
];

const TEMPERAMENTS: PetTemperament[] = ["calm", "normal", "impatient"];
const TEMPERAMENT_WEIGHTS = [0.3, 0.45, 0.25];

let petCounter = 0;

function weightedRandom(items: PetTemperament[], weights: number[]): PetTemperament {
  const total = weights.reduce((s, w) => s + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

export function generateRandomPet(): Pet {
  petCounter++;
  const species = ALL_SPECIES[Math.floor(Math.random() * ALL_SPECIES.length)];
  const temperament = weightedRandom(TEMPERAMENTS, TEMPERAMENT_WEIGHTS);
  const speciesInfo = SPECIES_DATA[species];
  const names = PET_NAMES[species];
  const name = names[Math.floor(Math.random() * names.length)];
  const patienceBase = 60000 + Math.random() * 30000;
  const dirtyLevel = Math.floor(Math.random() * 3) + 1;

  return {
    id: `pet_${Date.now()}_${petCounter}`,
    species,
    name: `${name}`,
    emoji: speciesInfo.emoji,
    temperament,
    patienceMax: patienceBase,
    patienceCurrent: patienceBase,
    dirtyLevel,
    arrivedAt: Date.now(),
  };
}

export function calculateSatisfaction(patienceRatio: number): {
  satisfaction: "very_satisfied" | "satisfied" | "unsatisfied";
  reputationChange: number;
  label: string;
  emoji: string;
} {
  if (patienceRatio > 0.6) {
    return {
      satisfaction: "very_satisfied",
      reputationChange: 3,
      label: "非常满意",
      emoji: "😍",
    };
  }
  if (patienceRatio > 0.3) {
    return {
      satisfaction: "satisfied",
      reputationChange: 1,
      label: "满意",
      emoji: "😊",
    };
  }
  return {
    satisfaction: "unsatisfied",
    reputationChange: -2,
    label: "不满意",
    emoji: "😡",
  };
}

export function calculateServiceTime(
  serviceType: ServiceType,
  equipments: Equipment[]
): number {
  const base = SERVICE_DATA[serviceType].duration;
  let speedMultiplier = 1;

  for (const eq of equipments) {
    if (!eq.purchased) continue;
    if (eq.effectType === `speed_${serviceType}`) {
      speedMultiplier *= 0.7;
    }
  }

  return base * speedMultiplier;
}

export function calculateServicePrice(serviceType: ServiceType): number {
  return SERVICE_DATA[serviceType].price;
}

export function getSpeciesInfo(species: PetSpecies) {
  return SPECIES_DATA[species];
}

export function getTemperamentMultiplier(temperament: PetTemperament): number {
  return TEMPERAMENT_DATA[temperament].multiplier;
}

export function getPatienceDecayRate(temperament: PetTemperament, equipments: Equipment[]): number {
  const base = TEMPERAMENT_DATA[temperament].multiplier;
  let patienceBoost = 1;
  for (const eq of equipments) {
    if (eq.purchased && eq.effectType === "patience_boost") {
      patienceBoost *= 0.8;
    }
  }
  return base * patienceBoost;
}
