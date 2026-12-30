// Builds public/css/theme-cobalt.css: the template's colour rules re-scoped under html.theme-cobalt
// with the palette swapped (graphite surfaces, stone text, cobalt accent).
import fs from "node:fs";
const root = process.argv[2] || ".";
const css = (f) => fs.readFileSync(`${root}/public/css/${f}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const P = { fill: "#2563EB", text: "#6F9BFF", border: "#3B7BF0" };
const grey = { "#2a2a2e": "#1F2124", "#35353a": "#2A2D31", "#303035": "#26292D", "#3f3f44": "#363A3F", "#292929": "#1C1E21", "#2d2d32": "#24272A",
  "#999": "#A8A29A", "#999999": "#A8A29A", "#666": "#6B6E73", "#ccc": "#D8D2C8", "#c9c9ce": "#D8D2C8", "#8f8f94": "#8E8A84", "#fff": "#EDE9E3", "#ffffff": "#EDE9E3" };
const colorProp = /^(background(-color)?|color|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|box-shadow|fill|stroke|text-shadow)$/i;
const mapValue = (prop, v) => {
  const p = prop.toLowerCase();
  v = v.replace(/#f7b90f\b/gi, p.startsWith("background") || p === "fill" ? P.fill : p === "color" ? P.text : P.border);
  v = v.replace(/#[0-9a-f]{3,6}\b/gi, (h) => grey[h.toLowerCase()] ?? h);
  return v;
};
// tiny parser: top-level rules and one level of @media
function parse(src) {
  const out = []; let i = 0;
  const readBlock = () => { let depth = 0, start = i; for (; i < src.length; i++) { if (src[i] === "{") depth++; else if (src[i] === "}") { depth--; if (depth === 0) { i++; return src.slice(start, i); } } } return src.slice(start); };
  while (i < src.length) {
    const open = src.indexOf("{", i); if (open < 0) break;
    const head = src.slice(i, open).trim(); i = open;
    const block = readBlock(); const body = block.slice(1, -1);
    if (head.startsWith("@media")) out.push({ media: head, rules: parse(body) });
    else if (head.startsWith("@")) continue; // keyframes, font-face: skip
    else out.push({ sel: head, body });
  }
  return out;
}
const scope = (sel) => sel.split(",").map((s) => s.trim()).filter(Boolean).map((s) =>
  /^html\b/.test(s) ? s.replace(/^html/, "html.theme-cobalt") : `html.theme-cobalt ${s}`).join(",\n");
function emit(rules, filter) {
  let o = "";
  for (const r of rules) {
    if (r.media) { const inner = emit(r.rules, filter); if (inner) o += `${r.media} {\n${inner}}\n`; continue; }
    const decls = r.body.split(";").map((d) => d.trim()).filter(Boolean).map((d) => { const k = d.indexOf(":"); return [d.slice(0, k).trim(), d.slice(k + 1).trim()]; })
      .filter(([p, v]) => colorProp.test(p) && filter(p, v));
    if (!decls.length || !r.sel) continue;
    o += `${scope(r.sel)} {\n${decls.map(([p, v]) => `\t${p}: ${mapValue(p, v)};`).join("\n")}\n}\n`;
    // text on a cobalt fill is white (the yellow fills carried dark text)
    if (decls.some(([p, v]) => /^background/i.test(p) && /#f7b90f/i.test(v))) {
      const sels = r.sel.split(",").map((x) => x.trim()).filter((x) => x && !/:(before|after)\b/.test(x));
      if (sels.length) o += `${scope(sels.join(", "))},\n${scope(sels.map((x) => x + " i, " + x + " span").join(", "))} {\n\tcolor: #FFFFFF;\n}\n`;
    }
  }
  return o;
}
const all = () => true, accentOnly = (p, v) => /#f7b90f/i.test(v);
let out = `/* Generated: the cobalt / graphite / stone variant. Active when <html> has class "theme-cobalt".\n   Palette: graphite #1F2124 #26292D #2A2D31 #363A3F, stone #EDE9E3 #D8D2C8 #A8A29A, cobalt ${P.fill} (fills) ${P.text} (text) ${P.border} (lines). */\n\n`;
out += "/* from dark-style.css */\n" + emit(parse(css("dark-style.css")), all);
out += "\n/* from color.css */\n" + emit(parse(css("color.css")), all);
out += "\n/* accent uses in style.css and custom.css */\n" + emit(parse(css("style.css")), accentOnly) + emit(parse(css("custom.css")), (p, v) => /#f7b90f|#c9c9ce|#ccc\b|#8f8f94|#999\b/i.test(v));
out += "\n/* hand-tuned */\n" + fs.readFileSync(new URL("./manual.css", import.meta.url), "utf8");
fs.writeFileSync(`${root}/public/css/theme-cobalt.css`, out);
console.log("bytes", out.length, "rules", (out.match(/\{/g) || []).length);
