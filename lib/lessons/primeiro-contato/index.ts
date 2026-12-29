import type { Lesson } from "@/lib/types";
import { unit } from "./unit";
import { lesson as lesson01 } from "./lesson-01";

export const unitEntry = {
  unit,
  lessons: [lesson01] as Lesson[],
};
