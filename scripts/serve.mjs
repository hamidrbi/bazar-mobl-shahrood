import {createServer} from "node:http";
import {createReadStream} from "node:fs";
import {stat} from "node:fs/promises";
import {createGzip} from "node:zlib";
import {extname,resolve,sep} from "node:path";
const port=Number(process.env.PORT??3000);
const root=resolve("out");
const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"application/javascript",".txt":"text/plain; charset=utf-8",".json":"application/json",".xml":"application/xml",".svg":"image/svg+xml",".webp":"image/webp",".woff2":"font/woff2",".png":"image/png"};
createServer(async(req,res)=>{
  let file;let status=200;
  try{
    const uri=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    // Next emits intercepted route segments in nested folders for static exports.
    const segmentPath=uri.replace(/(__next\.\$c\$segments)\.(__PAGE__\.txt)$/, "$1/$2");
    file=resolve(root,"."+segmentPath);
    if(file!==root&&!file.startsWith(root+sep))throw Error("path");
    if((await stat(file)).isDirectory())file=resolve(file,"index.html");
    if(!(await stat(file)).isFile())throw Error("file");
  }catch{file=resolve(root,"404.html");status=404}
  const ext=extname(file);
  const compressed=/\bgzip\b/.test(req.headers["accept-encoding"]??"")&&[".html",".js",".css",".xml",".txt",".json",".svg"].includes(ext);
  res.writeHead(status,{"Content-Type":mime[ext]??"application/octet-stream","Vary":"Accept-Encoding",...(compressed?{"Content-Encoding":"gzip"}:{}),"X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff","Cache-Control":file.includes(sep+"_next"+sep)?"public,max-age=31536000,immutable":"no-cache"});
  if(req.method==="HEAD"){res.end();return}
  const stream=createReadStream(file).on("error",()=>res.end());
  (compressed?stream.pipe(createGzip()):stream).pipe(res);
}).listen(port,"127.0.0.1",()=>console.log(`http://localhost:${port}/`));
