import { stGunkoGuide } from "./holy-knight-st-gunko";
import { stShepherdJuPeterGuide } from "./the-five-elders-st-shepherd-ju-peter";
import { stTopmanWarcuryGuide } from "./the-five-elders-st-topman-warcury";
import { jewelryBonneyGuide } from "./future-where-i-m-the-most-free-jewelry-bonney";
import { sSnakeGuide } from "./seraphim-s-snake";
import { stMarcusMarsGuide } from "./the-five-elders-st-marcus-mars";
import { stEthanbaronVNusjuroGuide } from "./the-five-elders-st-ethanbaron-v-nusjuro";
import type { CharacterGuide } from "./type";

export const characterGuides: Record<string, CharacterGuide> = {
  [stGunkoGuide.characterId]: stGunkoGuide,
  [stShepherdJuPeterGuide.characterId]: stShepherdJuPeterGuide,
  [stTopmanWarcuryGuide.characterId]: stTopmanWarcuryGuide,
  [jewelryBonneyGuide.characterId]: jewelryBonneyGuide,
  [sSnakeGuide.characterId]: sSnakeGuide,
  [stMarcusMarsGuide.characterId]: stMarcusMarsGuide,
  [stEthanbaronVNusjuroGuide.characterId]: stEthanbaronVNusjuroGuide,
};

export function hasCharacterGuide(characterId: string): boolean {
  return Object.hasOwn(characterGuides, characterId);
}

export function getCharacterGuide(characterId: string) {
  return characterGuides[characterId];
}
