import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(
  new URL("../src/app/globals.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//g, "");

/** Seletores de primeiro nível, ou seja, fora de qualquer `@layer`. */
function topLevelPreludes(source) {
  const preludes = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === "{") {
      if (depth === 0) preludes.push(source.slice(start, i).trim());
      depth++;
    } else if (char === "}") {
      depth--;
      if (depth === 0) start = i + 1;
    } else if (char === ";" && depth === 0) {
      start = i + 1;
    }
  }
  return preludes;
}

// CSS sem layer vence os utilitários do Tailwind: com `::selection` solto, o
// bloco de contato (claro) ficava com texto branco sobre rosa, ilegível.
test("::selection fica em um @layer, para `selection:*` funcionar", () => {
  assert.match(css, /::selection/);
  assert.deepEqual(
    topLevelPreludes(css).filter((prelude) => prelude.includes("::selection")),
    [],
  );
});
