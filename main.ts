import { mkdirSync, writeFileSync } from "node:fs";

// Your Mom's Most Repeated Line — entry for make.fun
// One line: the sentence mom has repeated ten thousand times,
// word for word the way she says it.
const entry =
  "Nanti kalau Ibu sudah nggak ada, baru kamu tahu rasanya — masakan Ibu nggak bisa dipesan lewat aplikasi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
