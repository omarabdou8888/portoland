import type { Lesson } from "@/lib/types";
import { unit } from "./unit";
import { lesson as lesson01 } from "./lesson-01";
import { lesson as lesson02 } from "./lesson-02";
import { lesson as lesson03 } from "./lesson-03";
import { lesson as lesson04 } from "./lesson-04";

export const unitEntry = {
  unit,
  lessons: [lesson01, lesson02, lesson03, lesson04] as Lesson[],
};
