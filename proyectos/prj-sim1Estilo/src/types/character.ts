export type Character = {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
};

export type CharacterResponse = {
  results: Character[];
};
