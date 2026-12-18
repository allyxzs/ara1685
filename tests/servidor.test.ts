import { test } from "node:test";
import assert from "node:assert";
import { servidor } from "../src/main.ts";

test("health, demo, calc, index", async () => {
  const srv = servidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(h, { ok: true, agente: "ara1685", porta: 16850 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(typeof d.value, "number");
    const c = await (await fetch(`http://127.0.0.1:${port}/api/calc`, { method: "POST",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({ x: 1, y: 2, z: 3 }) })).json();
    assert.equal(c.parts.length, 3);
    const idx = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(idx.includes("ARA 1685"));
  } finally { srv.close(); }
});
