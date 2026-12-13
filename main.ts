// A New Year's Letter Worth Keeping
// make.fun bounty: u-sage-falcon-20-7096-a-new-year-s-letter-worth-51e454b2
// Student to teacher, one remembered comment in October, plain and
// a little nervous, closing with a wish a student would actually make.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Dear Ms. Alvarez,",
  "",
  "Happy New Year. I know students probably say this a lot, but thank you for not giving up on me in October, when I kept turning in half-finished essays. Instead of just a grade, you wrote, \"The ideas are here. Now finish one.\" I still think about that whenever I get stuck. (I finished the next one.)",
  "",
  "I hope your classroom heater works this year, and that at least one class laughs at your jokes the first time.",
  "",
  "From your student in third period,",
  "Daniel",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
