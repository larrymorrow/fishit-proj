export interface Fish {
  id: string;
  name: string;
  location: string;
  baseRarity: number; // 1 in X
  weightRange?: string;
}

export const fishes: Fish[] = [
  // Fisherman Island
  { id: "crystal-crab", name: "Crystal Crab", location: "Fisherman Island", baseRarity: 750000 },
  { id: "orca", name: "Orca", location: "Fisherman Island", baseRarity: 1500000 },
  
  // Ocean
  { id: "blob-shark", name: "Blob Shark", location: "Ocean", baseRarity: 250000 },
  { id: "ghost-shark", name: "Ghost Shark", location: "Ocean", baseRarity: 500000 },
  { id: "worm-fish", name: "Worm Fish", location: "Ocean", baseRarity: 3000000 },
  
  // Kohana
  { id: "lochness-monster", name: "Lochness Monster", location: "Kohana", baseRarity: 3000000 },
  
  // Coral Reefs
  { id: "eerie-shark", name: "Eerie Shark", location: "Coral Reefs", baseRarity: 250000 },
  { id: "monster-shark", name: "Monster Shark", location: "Coral Reefs", baseRarity: 2500000 },
  
  // Esoteric Depths
  { id: "thin-armor-shark", name: "Thin Armor Shark", location: "Esoteric Depths", baseRarity: 300000 },
  { id: "scare", name: "Scare", location: "Esoteric Depths", baseRarity: 3000000 },
  
  // Tropical Grove
  { id: "great-whale", name: "Great Whale", location: "Tropical Grove", baseRarity: 950000, weightRange: "90.70K kg – 116.04K kg" },
  
  // Crater Island
  { id: "frostborn-shark", name: "Frostborn Shark", location: "Crater Island", baseRarity: 500000 },
  
  // Treasure Room - Lost Isle
  { id: "queen-crab", name: "Queen Crab", location: "Treasure Room - Lost Isle", baseRarity: 800000 },
  { id: "king-crab", name: "King Crab", location: "Treasure Room - Lost Isle", baseRarity: 1200000 },
  
  // Sisyphus Statue - Lost Isle
  { id: "panther-eel", name: "Panther Eel", location: "Sisyphus Statue - Lost Isle", baseRarity: 750000 },
  { id: "giant-squid", name: "Giant Squid", location: "Sisyphus Statue - Lost Isle", baseRarity: 800000 },
  { id: "robot-kraken", name: "Robot Kraken", location: "Sisyphus Statue - Lost Isle", baseRarity: 3500000 },
  
  // Admin Event Ocean
  { id: "ghost-worm-fish", name: "Ghost Worm Fish", location: "Admin Event Ocean", baseRarity: 1000000 },
  { id: "megalodon", name: "Megalodon", location: "Admin Event Ocean", baseRarity: 4000000 },
  
  // Ancient Jungle
  { id: "king-jelly", name: "King Jelly", location: "Ancient Jungle", baseRarity: 1500000 },
  { id: "mosasaur-shark", name: "Mosasaur Shark", location: "Ancient Jungle", baseRarity: 800000 },
  
  // Ancient Jungle - Sacred Temple
  { id: "elshark-gran-maja", name: "Elshark Gran Maja", location: "Ancient Jungle - Sacred Temple", baseRarity: 4000000 },
  { id: "bone-whale", name: "Bone Whale", location: "Ancient Jungle - Sacred Temple", baseRarity: 2000000 },
  
  // Ancient Jungle - Underground Cellar
  { id: "ancient-whale", name: "Ancient Whale", location: "Ancient Jungle - Underground Cellar", baseRarity: 2750000 },
];
