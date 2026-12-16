import type { Character, CharacterResponse } from "../types/character";

export const API_URL = `https://rickandmortyapi.com/api/character/`;

export async function getCharacter(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) throw new Error("Error");
  const data: CharacterResponse = await response.json();
  return data.results;
}
