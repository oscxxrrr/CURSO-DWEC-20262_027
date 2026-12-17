import type { Character, CharacterResponse } from "../types/character";

export const API_URL = "https://rickandmortyapi.com/api";

export async function getCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(`${API_URL}/character`, { signal });
  if (!response.ok) throw new Error(`Error: ${response.status}`);
  const data: CharacterResponse = await response.json();
  return data.results;
}

export async function getCharacter(
  id: number,
  signal: AbortSignal,
): Promise<Character> {
  const response = await fetch(`${API_URL}/character/${id}`, { signal });
  if (!response.ok) throw new Error(`Error: ${response.status}`);
  const character: Character = await response.json();
  return character;
}
