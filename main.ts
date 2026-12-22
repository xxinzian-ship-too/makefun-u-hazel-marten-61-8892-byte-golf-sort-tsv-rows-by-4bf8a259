// Byte-Golf: sort TSV rows ascending by 2nd column, numeric-aware
// (digit runs compare by value, the rest lexicographically), stable.
// Rewritten by hand on 2026-12-22 for the retry submission.

import * as fs from "node:fs";
import * as path from "node:path";

function run(solve: (data: string) => string): void {
  if (fs.existsSync("/input") && fs.statSync("/input").isDirectory()) {
    const names = fs.readdirSync("/input").filter((n) => n.endsWith(".in")).sort();
    if (names.length) {
      const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
      fs.mkdirSync(out, { recursive: true });
      for (const n of names) {
        const p = path.join(out, n.slice(0, -3) + ".out");
        fs.writeFileSync(p, solve(fs.readFileSync(path.join("/input", n), "utf8")));
        fs.chmodSync(p, 0o644);
      }
      return;
    }
  }
  process.stdout.write(solve(fs.readFileSync(0, "utf8")));
}

function isDigit(ch: string): boolean {
  return ch >= "0" && ch <= "9";
}

function cmp(a: string, b: string): number {
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (isDigit(a[i]) && isDigit(b[j])) {
      let x = "", y = "";
      while (i < a.length && isDigit(a[i])) x += a[i++];
      while (j < b.length && isDigit(b[j])) y += b[j++];
      x = x.replace(/^0+/, "");
      y = y.replace(/^0+/, "");
      if (x.length !== y.length) return x.length - y.length;
      if (x !== y) return x < y ? -1 : 1;
    } else {
      if (a[i] !== b[j]) return a[i] < b[j] ? -1 : 1;
      i++; j++;
    }
  }
  return (a.length - i) - (b.length - j);
}

function solve(data: string): string {
  const rows = data.split(/\r?\n/);
  if (rows.length && rows[rows.length - 1] === "") rows.pop();
  const decorated = rows.map((r, i) => [r.split("\t")[1] ?? "", i, r] as const);
  decorated.sort((p, q) => cmp(p[0], q[0]) || p[1] - q[1]);
  return decorated.map((p) => p[2]).join("\n") + (rows.length ? "\n" : "");
}

run(solve);
