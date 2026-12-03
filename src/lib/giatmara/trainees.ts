import type { TraineeListing } from "./types";
import { EXTRA_CATEGORY_SPECIALISTS } from "./specialists";
import { INITIAL_CORE_TRAINEES } from "./seed/initial-core";
import { INITIAL_TAILORING_TRAINEES } from "./seed/initial-tailoring";
import { INITIAL_ELECTRICAL_TRAINEES } from "./seed/initial-electrical";

export const INITIAL_TRAINEES: TraineeListing[] = [
  ...INITIAL_CORE_TRAINEES,
  ...INITIAL_TAILORING_TRAINEES,
  ...INITIAL_ELECTRICAL_TRAINEES,
  ...EXTRA_CATEGORY_SPECIALISTS,
];
