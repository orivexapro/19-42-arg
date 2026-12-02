import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT || 4173);
const root = fileURLToPath(new URL(".", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".wav": "audio/wav" };

createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
    const relative = normalize(urlPath === "/" ? "index.html" : urlPath.slice(1));
    const file = join(root, relative);
    if (!file.startsWith(root)) throw new Error("Not found");
    const info = await stat(file);
    if (!info.isFile()) throw new Error("Not found");
    if (extname(file) === ".mp4") {
      const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
      const start = match ? Number(match[1]) : 0;
      const end = match?.[2] ? Math.min(Number(match[2]),info.size-1) : info.size-1;
      if (start > end || start >= info.size) {
        res.writeHead(416, {"Content-Range":"bytes */"+info.size});res.end();return;
      }
      res.writeHead(match ? 206 : 200, {"Content-Type":"video/mp4","Accept-Ranges":"bytes",
        "Content-Length":end-start+1,...(match ? {"Content-Range":"bytes "+start+"-"+end+"/"+info.size} : {})});
      if (req.method==="HEAD") {res.end();return;}
      const stream=createReadStream(file,{start,end});
      res.on("close",()=>stream.destroy());
      stream.on("error",()=>res.destroy());
      stream.pipe(res);
      return;
    }
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end("Introuvable");
  }
}).listen(port, "127.0.0.1", () => console.log(`19:41 — http://127.0.0.1:${port}`));

