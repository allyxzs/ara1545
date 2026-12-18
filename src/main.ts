import {readFileSync} from "node:fs";
import {CONFIG,analyze,demo,grafico,noteText} from "./core.ts";
import {servidor} from "./servidor.ts";
const args=process.argv.slice(2);const cmd=args[0]||"demo";
const langIdx=args.indexOf("--lang");const lang=langIdx>=0?args[langIdx+1]:"en";
function printResult(r:any){console.log(JSON.stringify(r,null,2));
 for(const code of r.notes)console.log("- "+noteText(code,["en","pt","es"].includes(lang)?lang:"en"));}
if(cmd==="--version"||cmd==="version"){console.log(`ara${CONFIG.n} 1.0.0`);}
else if(cmd==="demo"){const d=demo();console.log(JSON.stringify(d.input,null,2));printResult(d.result);}
else if(cmd===CONFIG.cmd||cmd==="analyze"){const file=args.find((x:string)=>!x.startsWith("--")&&x!==cmd&&x!==lang);
 if(!file){console.error(`usage: ara${CONFIG.n} ${CONFIG.cmd} <file.json>`);process.exit(2);}
 printResult(analyze(JSON.parse(readFileSync(file,"utf8"))));}
else if(cmd==="grafico"){process.stdout.write(grafico());}
else if(cmd==="serve"){const pIdx=args.indexOf("--port");const port=pIdx>=0?Number(args[pIdx+1]):CONFIG.port;
 servidor().listen(port,"127.0.0.1",()=>console.log(`ARA ${CONFIG.n} ${CONFIG.name} at http://127.0.0.1:${port}/`));}
else{console.error("commands: demo | "+CONFIG.cmd+" <file.json> | grafico | serve [--port N] | --version");process.exit(2);}
