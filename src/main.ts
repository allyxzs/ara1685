import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { compute, graficoSvg } from "./core.ts";
import { paginaHTML } from "./pagina.ts";

export const AGENTE = "ara1685"; export const PORTA = 16850;
export const KIND = "particle"; export const COR = "#a3e635"; export const NOME = "Particle Physics Atlas";
export const PADRAO = [938.27, 1, 0.5];

export function resultado(x: number, y: number, z: number) {
  const { value, parts } = compute(KIND, x, y, z);
  return { agente: AGENTE, kind: KIND, value, parts, inputs: { x, y, z }, date: "2026-12-18" };
}
export function servidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/") { res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"}); res.end(paginaHTML); return; }
    if (url === "/api/health") { res.writeHead(200, {"Content-Type": "application/json"});
      res.end(JSON.stringify({ ok: true, agente: AGENTE, porta: PORTA })); return; }
    if (url === "/api/demo") { res.writeHead(200, {"Content-Type": "application/json"});
      res.end(JSON.stringify(resultado(PADRAO[0], PADRAO[1], PADRAO[2]))); return; }
    if (url === "/api/calc" && req.method === "POST") {
      let body = ""; req.on("data", (c) => body += c);
      req.on("end", () => { try { const d = JSON.parse(body);
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(resultado(+d.x, +d.y, +d.z)));
      } catch { res.writeHead(400); res.end("bad json"); } }); return; }
    res.writeHead(404); res.end("not found");
  });
}
function main() {
  const raw = process.argv.slice(2); const args: string[] = [];
  for (let i = 0; i < raw.length; i++) { if (raw[i] === "--lang") i++; else args.push(raw[i]); }
  const cmd = args[0];
  if (cmd === "--version" || cmd === "version") console.log("ara1685 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(resultado(PADRAO[0], PADRAO[1], PADRAO[2]), null, 2));
  else if (cmd === "calc") { const d = JSON.parse(readFileSync(args[1], "utf8"));
    console.log(JSON.stringify(resultado(+d.x, +d.y, +d.z), null, 2)); }
  else if (cmd === "grafico") { const out = args[1] || "assets/grafico.svg";
    writeFileSync(out, graficoSvg(NOME, COR, KIND, PADRAO)); console.log("wrote " + out); }
  else if (cmd === "serve") { servidor().listen(PORTA, "127.0.0.1", () =>
    console.log("ara1685 at http://127.0.0.1:" + PORTA)); }
  else { console.log("usage: ara1685 demo|calc <file>|grafico [path]|serve|--version"); if (cmd) process.exit(2); }
}
if (import.meta.url === "file://" + process.argv[1]) main();
