import type { Lesson } from "@/lib/types";
import { unit } from "./unit";
import { lesson as lesson01 } from "./lesson-01";
import { lesson as lesson02 } from "./lesson-02";
import { lesson as lesson03 } from "./lesson-03";
import { lesson as lesson04 } from "./lesson-04";
import { lesson as lesson05 } from "./lesson-05";
import { lesson as lesson06 } from "./lesson-06";
import { lesson as lesson07 } from "./lesson-07";
import { lesson as lesson08 } from "./lesson-08";

export const unitEntry = {
  unit,
  lessons: [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson07, lesson08] as Lesson[],
};
