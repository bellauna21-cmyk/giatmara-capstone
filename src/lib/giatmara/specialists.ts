import type { TraineeListing } from "./types";
import { AIRCOND_SPECIALISTS } from "./seed/extra-aircond-hvac";
import { PLUMBING_SPECIALISTS } from "./seed/extra-plumbing";
import { AUTOMOTIVE_SPECIALISTS } from "./seed/extra-automotive";
import { MOTORCYCLE_SPECIALISTS } from "./seed/extra-motorcycle";
import { WELDING_SPECIALISTS } from "./seed/extra-welding";
import { CULINARY_SPECIALISTS } from "./seed/extra-culinary";
import { BEAUTY_SPECIALISTS } from "./seed/extra-beauty";
import { IT_COMPUTER_SPECIALISTS } from "./seed/extra-it-computer";

export const EXTRA_CATEGORY_SPECIALISTS: TraineeListing[] = [
  ...AIRCOND_SPECIALISTS,
  ...PLUMBING_SPECIALISTS,
  ...AUTOMOTIVE_SPECIALISTS,
  ...MOTORCYCLE_SPECIALISTS,
  ...WELDING_SPECIALISTS,
  ...CULINARY_SPECIALISTS,
  ...BEAUTY_SPECIALISTS,
  ...IT_COMPUTER_SPECIALISTS,
];
