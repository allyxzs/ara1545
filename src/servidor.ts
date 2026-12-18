import {createServer} from "node:http";
import {CONFIG,analyze,demo} from "./core.ts";
import {PAGINA} from "./pagina.ts";
export function servidor(){
 return createServer((req,res)=>{
  const url=new URL(req.url||"/","http://127.0.0.1");
  const json=(code:number,obj:any)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(obj));};
  if(req.method==="GET"&&url.pathname==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(PAGINA);return;}
  if(req.method==="GET"&&url.pathname==="/api/health"){json(200,{ok:true,agente:"ara"+CONFIG.n,porta:CONFIG.port});return;}
  if(req.method==="GET"&&url.pathname==="/api/demo"){json(200,demo());return;}
  if(req.method==="POST"&&(url.pathname==="/api/"+CONFIG.cmd||url.pathname==="/api/analyze")){
   let body="";req.on("data",c=>body+=c);req.on("end",()=>{try{json(200,analyze(JSON.parse(body)));}catch(e:any){json(400,{error:String(e.message||e)});}});return;}
  json(404,{error:"not found"});
 });
}
