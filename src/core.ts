
export function compute(kind: string, x: number, y: number, z: number): { value: number; parts: number[] } {
  let parts: number[]; let value: number;
  switch (kind) {
    case "carbon": parts = [x*12*0.42, y*12*0.19, z*250]; value = parts[0]+parts[1]+parts[2]; break;
    case "aqi": {
      const a = x<=12 ? x*50/12 : x<=35.4 ? 50+(x-12)*50/23.4 : 100+(x-35.4)*2;
      const b = y<=54 ? y*50/54 : 50+(y-54)*0.5;
      const c = z<=54 ? z*50/54 : 50+(z-54);
      parts=[a,b,c]; value=Math.max(a,b,c); break; }
    case "color": { const cl=(v:number)=>Math.min(255,Math.max(0,v));
      parts=[0.2126*cl(x),0.7152*cl(y),0.0722*cl(z)]; value=parts[0]+parts[1]+parts[2]; break; }
    case "laser": { const ph=1240/Math.max(x,1), loss=0.2*z, out=y*Math.pow(10,-loss/10);
      parts=[ph,loss,out]; value=out; break; }
    case "quantum": { const fr=x*z/Math.max(y,0.001); parts=[fr,1240/Math.max(x,1),x/1000]; value=fr; break; }
    case "relativity": { const b=Math.min(Math.max(x,0),0.999), g=1/Math.sqrt(1-b*b);
      parts=[g,y*g,z/g]; value=g; break; }
    case "particle": parts=[x/1000,x*1.78266192e-30,1239.84/Math.max(x,0.001)]; value=x/1000; break;
    case "decay": { const f=Math.pow(0.5,z/Math.max(y,0.001)); parts=[x*f,x-x*f,f*100]; value=x*f; break; }
    case "energy": { const eff=y/100, fi=x*8.2e13*eff/3.6e15, fu=x*3.4e14*eff/3.6e15;
      parts=[fi,fu,fu*1000/Math.max(z,1)]; value=fu; break; }
    default: parts=[x-y,y/Math.max(x,0.001)*100,y/Math.max(z-y,1)]; value=x-y;
  }
  return { value, parts };
}
export function graficoSvg(name: string, color: string, kind: string, defs: number[]): string {
  const { parts } = compute(kind, defs[0], defs[1], defs[2]);
  const mx = Math.max(...parts.map(Math.abs), 1e-9); let bars = "";
  parts.forEach((q, i) => { const w = Math.abs(q)/mx*420;
    bars += `<rect x="150" y="${70+i*56}" width="${w.toFixed(1)}" height="30" rx="9" fill="${color}"/><text x="20" y="${92+i*56}" font-size="20" fill="#eef2ff">${"ABC"[i]}</text><text x="${(162+w).toFixed(1)}" y="${92+i*56}" font-size="18" fill="#aeb9d4">${q.toPrecision(4)}</text>`; });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="280" viewBox="0 0 760 280"><rect width="760" height="280" rx="24" fill="#070b16"/><text x="20" y="42" font-size="26" font-weight="700" fill="#eef2ff">${name}</text>${bars}</svg>
`;
}
