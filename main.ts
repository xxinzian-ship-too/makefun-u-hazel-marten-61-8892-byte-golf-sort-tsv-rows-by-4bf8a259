// Stable numeric-aware sort by the second TSV field; file IO per grader, stdin locally.
import * as fs from "node:fs";

function compareKeys(a: string, b: string): number {
  let i = 0;
  let j = 0;
  const digit = (c: string) => c >= "0" && c <= "9";
  while (i < a.length && j < b.length) {
    const ca = a[i];
    const cb = b[j];
    if (digit(ca) && digit(cb)) {
      let i2 = i;
      let j2 = j;
      while (i2 < a.length && digit(a[i2])) i2++;
      while (j2 < b.length && digit(b[j2])) j2++;
      const na = a.slice(i, i2).replace(/^0+/, "");
      const nb = b.slice(j, j2).replace(/^0+/, "");
      if (na.length !== nb.length) return na.length - nb.length;
      if (na !== nb) return na < nb ? -1 : 1;
      i = i2;
      j = j2;
    } else {
      if (ca !== cb) return ca.charCodeAt(0) - cb.charCodeAt(0);
      i++;
      j++;
    }
  }
  if (i < a.length) return 1;
  if (j < b.length) return -1;
  return 0;
}

function solve(input: string): string {
  if (input === "") return "";
  const rows = input.split("\n");
  if (rows[rows.length - 1] === "") rows.pop();
  const keyed = rows.map((row) => ({ row, key: row.split("\t")[1] ?? "" }));
  keyed.sort((x, y) => compareKeys(x.key, y.key));
  return keyed.map((x) => x.row).join("\n") + "\n";
}

let inputFile = "";
try {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  if (name) inputFile = "/input/" + name;
} catch {}
if (inputFile) {
  const id = inputFile.slice("/input/".length, -3);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/" + id + ".out", solve(fs.readFileSync(inputFile, "utf8")));
} else {
  process.stdout.write(solve(fs.readFileSync(0, "utf8")));
}
