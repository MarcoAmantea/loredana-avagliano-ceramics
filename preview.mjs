import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./out/", import.meta.url));
const port = Number(process.argv[2] || 4178);
const types = {
  ".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"application/javascript",
  ".svg":"image/svg+xml", ".txt":"text/plain; charset=utf-8", ".woff2":"font/woff2",
  ".mp4":"video/mp4", ".webp":"image/webp", ".jpg":"image/jpeg", ".png":"image/png"
};
const publicFiles = () => new Set(fs.readdirSync(root, {recursive:true,withFileTypes:true})
  .filter(entry => entry.isFile())
  .map(entry => path.join(entry.parentPath,entry.name)));

let allowed = publicFiles();
const server = http.createServer((req, res) => {
  if (req.method === "POST") {
    if (req.url !== "/netlify-forms.html") return res.writeHead(405).end();
    let data = "";
    req.setEncoding("utf8");
    req.on("data", chunk => { if (data.length < 65536) data += chunk; });
    req.on("end", () => {
      const fields = new URLSearchParams(data);
      const valid = fields.get("form-name") === "contatto" && !fields.get("bot-field")
        && ["language","name","email","subject","message"].every(k => fields.get(k)?.trim());
      res.writeHead(valid ? 202 : 400, {"X-LoAv-Preview":"1", "Cache-Control":"no-store"}).end();
    });
    return;
  }
  let file;
  try {
    const route = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    file = path.resolve(root, "." + route, route.endsWith("/") ? "index.html" : "");
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (!allowed.has(file)) allowed = publicFiles();
  if (!allowed.has(file)) {
    res.statusCode = 404;
    file = path.join(root, "404.html");
  }
  res.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).on("error", () => res.destroy()).pipe(res);
});
server.listen(port, "127.0.0.1", () => console.log("LoAv · http://127.0.0.1:" + port + "/"));
