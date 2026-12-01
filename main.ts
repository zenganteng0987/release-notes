import * as fs from "node:fs";

const line =
  "v1.2.0: Fixed chair serving as wardrobe; 14 shirts moved to the floor. " +
  "Chair now seats exactly one (1) person. [BUG-114]";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
