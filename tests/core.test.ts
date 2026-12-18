import { test } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { compute, graficoSvg } from "../src/core.ts";
import { paginaHTML } from "../src/pagina.ts";
import { KIND, PADRAO, NOME, COR } from "../src/main.ts";

test("demo value", () => {
  const { value, parts } = compute(KIND, PADRAO[0], PADRAO[1], PADRAO[2]);
  assert.ok(Math.abs(value - (0.9382699999999999)) <= Math.abs(0.9382699999999999) * 1e-9 + 1e-9, String(value));
  assert.equal(parts.length, 3);
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(NOME, COR, KIND, PADRAO), graficoSvg(NOME, COR, KIND, PADRAO));
});
test("trilingual dictionaries have identical keys", () => {
  const m = paginaHTML.match(/const I18N=(\{.*?\});let lang/s);
  assert.ok(m); const d = JSON.parse(m[1]);
  const keys = Object.keys(d.en).sort();
  assert.deepEqual(Object.keys(d.pt).sort(), keys);
  assert.deepEqual(Object.keys(d.es).sort(), keys);
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(paginaHTML.includes(s), s);
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(f, "utf8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md"), f);
  }
});
