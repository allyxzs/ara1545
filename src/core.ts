export const CONFIG:any={"n": 1545, "name": "Workplace Harassment Log", "port": 15450, "palette": "#fb7185", "cmd": "report", "demo": {"age": 0, "flag": true, "items": [{"title": "Public humiliation in meeting", "category": "moral", "status": "urgent", "weight": 4, "days": 2, "evidence": true, "severity": 5}, {"title": "Impossible deadline as punishment", "category": "moral", "status": "pending", "weight": 3, "days": 8, "evidence": true, "severity": 4}, {"title": "Messages outside hours with threats", "category": "digital", "status": "progress", "weight": 3, "days": 5, "evidence": true, "severity": 4}, {"title": "Witness names recorded privately", "category": "evidence", "status": "done", "weight": 2, "days": 0, "evidence": true, "severity": 2}, {"title": "Internal channel protocol read", "category": "reporting", "status": "progress", "weight": 2, "days": 3, "evidence": false, "severity": 2}, {"title": "External support options listed", "category": "reporting", "status": "pending", "weight": 2, "days": 7, "evidence": false, "severity": 3}]}, "notes": {"disclaimer": {"en": "Educational organizer only — not legal advice and not a substitute for a lawyer, public defender, school, union or official body.", "pt": "Organizador educacional apenas — não é aconselhamento jurídico nem substitui advogado, defensoria, escola, sindicato ou órgão oficial.", "es": "Organizador educativo solamente — no es asesoría jurídica ni sustituye a un abogado, defensoría, escuela, sindicato u organismo oficial."}, "age80": {"en": "Age 80+: special priority attention generally applies — confirm locally.", "pt": "80 anos ou mais: em geral há prioridade especial de atendimento — confirme localmente.", "es": "80 años o más: en general hay prioridad especial de atención — confirme localmente."}, "transport65": {"en": "Age 65+: free urban public transport is a common right — check the local card rules.", "pt": "65 anos ou mais: transporte público urbano gratuito é direito comum — confira as regras locais do cartão.", "es": "65 años o más: el transporte público urbano gratuito es un derecho común — revise las reglas locales de la tarjeta."}, "child": {"en": "Age bracket: child (under 12 in the Brazilian ECA framing).", "pt": "Faixa etária: criança (menos de 12 anos no enquadramento do ECA).", "es": "Franja etaria: niño/a (menos de 12 años en el marco del ECA brasileño)."}, "adolescent": {"en": "Age bracket: adolescent (12–17 in the Brazilian ECA framing).", "pt": "Faixa etária: adolescente (12–17 anos no enquadramento do ECA).", "es": "Franja etaria: adolescente (12–17 años en el marco del ECA brasileño)."}, "adult_out": {"en": "Age 18+: outside child/adolescent scope — use adult rights channels.", "pt": "18 anos ou mais: fora do escopo criança/adolescente — use canais de direitos de adultos.", "es": "18 años o más: fuera del alcance niñez/adolescencia — use canales de derechos de adultos."}, "waiting_long": {"en": "A request has waited over 15 days: ask for a written protocol number and deadline.", "pt": "Um pedido espera há mais de 15 dias: peça número de protocolo e prazo por escrito.", "es": "Una solicitud espera hace más de 15 días: pida número de protocolo y plazo por escrito."}, "pattern_repeat": {"en": "Repeated category: treat as a pattern, not isolated incidents, when reporting.", "pt": "Categoria repetida: trate como padrão, não incidentes isolados, ao relatar.", "es": "Categoría repetida: trátela como patrón, no incidentes aislados, al informar."}, "severity_high": {"en": "High-severity item present: prioritize safety and a trusted adult/professional today.", "pt": "Item de alta gravidade presente: priorize segurança e um adulto/profissional de confiança hoje.", "es": "Elemento de alta gravedad presente: priorice la seguridad y un adulto/profesional de confianza hoy."}, "retaliation": {"en": "Retaliation risk flagged: keep copies outside work systems and seek union/legal support before reporting.", "pt": "Risco de retaliação sinalizado: guarde cópias fora dos sistemas do trabalho e busque apoio sindical/jurídico antes de denunciar.", "es": "Riesgo de represalias señalado: guarde copias fuera de los sistemas laborales y busque apoyo sindical/jurídico antes de denunciar."}, "evidence_low": {"en": "Evidence coverage is low: save dates, messages and witness names privately.", "pt": "Cobertura de evidências baixa: guarde datas, mensagens e nomes de testemunhas em privado.", "es": "Cobertura de evidencia baja: guarde fechas, mensajes y nombres de testigos en privado."}, "evidence_good": {"en": "Evidence coverage is good: keep originals unchanged and backed up.", "pt": "Cobertura de evidências boa: mantenha originais inalterados e com backup.", "es": "Cobertura de evidencia buena: mantenga los originales sin cambios y con respaldo."}}};
export const POINTS:Record<string,number>={done:100,progress:60,pending:25,urgent:0,missing:0};
export interface Item{title:string;category:string;status:string;weight:number;days:number;evidence:boolean;severity:number}
export function validate(input:any):{age:number;flag:boolean;items:Item[]}{
 if(!input||typeof input!=="object")throw new Error("input must be a JSON object");
 const items=input.items; if(!Array.isArray(items)||items.length===0)throw new Error("items must be a non-empty array");
 const age=Number(input.age||0); if(age<0||age>120)throw new Error("age must be 0-120");
 if((CONFIG.n===1541||CONFIG.n===1542)&&age<1)throw new Error("age is required (1-120)");
 const out:Item[]=items.map((raw:any,i:number)=>{
  const it:Item={title:String(raw.title||""),category:String(raw.category||"general"),status:String(raw.status||"pending"),
   weight:Number(raw.weight??1),days:Number(raw.days??0),evidence:Boolean(raw.evidence),severity:Number(raw.severity??1)};
  if(!it.title)throw new Error(`items[${i}].title is required`);
  if(!(it.status in POINTS))throw new Error(`items[${i}].status invalid: ${it.status}`);
  if(!(it.weight>0&&it.weight<=10))throw new Error(`items[${i}].weight must be 1-10`);
  if(it.days<0||it.days>3650)throw new Error(`items[${i}].days out of range`);
  if(it.severity<1||it.severity>5)throw new Error(`items[${i}].severity must be 1-5`);
  return it;});
 return {age,flag:Boolean(input.flag),items:out};
}
export function analyze(input:any):any{
 const {age,flag,items}=validate(input);
 const tw=items.reduce((s,i)=>s+i.weight,0);
 const score=Math.round(items.reduce((s,i)=>s+POINTS[i.status]*i.weight,0)/tw);
 const level=score>=80?"strong":score>=55?"progressing":score>=30?"attention":"urgent";
 const counts={total:items.length,done:items.filter(i=>i.status==="done").length,
  urgent:items.filter(i=>i.status==="urgent"||i.status==="missing").length,
  pending:items.filter(i=>i.status==="pending").length,progress:items.filter(i=>i.status==="progress").length};
 const evidence_pct=Math.round(100*items.filter(i=>i.evidence).length/items.length);
 const priorities=items.filter(i=>["urgent","missing","pending"].includes(i.status))
  .sort((x,y)=>(x.status==="pending"?1:0)-(y.status==="pending"?1:0)||y.weight-x.weight||y.days-x.days||x.title.localeCompare(y.title)).slice(0,5)
  .map(i=>({title:i.title,category:i.category,status:i.status,days:i.days,severity:i.severity}));
 const catMap=new Map<string,{sum:number;w:number}>();
 for(const i of items){const c=catMap.get(i.category)||{sum:0,w:0};c.sum+=POINTS[i.status]*i.weight;c.w+=i.weight;catMap.set(i.category,c);}
 const categories=[...catMap.entries()].sort((x,y)=>x[0].localeCompare(y[0])).map(([category,c])=>({category,score:Math.round(c.sum/c.w)}));
 const notes:string[]=["disclaimer"];
 if(CONFIG.n===1541){if(age>=80)notes.push("age80");if(age>=65)notes.push("transport65");}
 if(CONFIG.n===1542){notes.push(age<12?"child":age<18?"adolescent":"adult_out");}
 if(items.some(i=>i.days>15&&i.status!=="done"))notes.push("waiting_long");
 const seen=new Map<string,number>();for(const i of items)if(i.status!=="done")seen.set(i.category,(seen.get(i.category)||0)+1);
 if([...seen.values()].some(v=>v>=2))notes.push("pattern_repeat");
 if(items.some(i=>i.severity>=5&&i.status==="urgent"))notes.push("severity_high");
 if(flag)notes.push("retaliation");
 notes.push(evidence_pct<50?"evidence_low":"evidence_good");
 return {agente:"ara"+CONFIG.n,score,level,counts,evidence_pct,priorities,categories,notes,reference_date:"2026-12-18"};
}
export function demo():any{return {input:CONFIG.demo,result:analyze(CONFIG.demo)};}
export function grafico():string{
 const r=analyze(CONFIG.demo);const bars=r.categories.map((c:any,i:number)=>{
  const y=70+i*56;const wdt=Math.round(c.score*4.2);
  return `<text x="30" y="${y+22}" fill="#e2e8f0" font-family="sans-serif" font-size="17">${c.category}</text><rect x="230" y="${y}" width="420" height="30" rx="9" fill="#1e293b"/><rect x="230" y="${y}" width="${wdt}" height="30" rx="9" fill="${CONFIG.palette}"/><text x="665" y="${y+22}" fill="#e2e8f0" font-family="sans-serif" font-size="17">${c.score}</text>`;}).join("\n");
 const h=110+r.categories.length*56;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" width="720" height="${h}"><rect width="720" height="${h}" rx="18" fill="#0b0f17"/><text x="30" y="42" fill="${CONFIG.palette}" font-family="sans-serif" font-size="23" font-weight="bold">ARA ${CONFIG.n} · category scores · demo ${r.score}/100</text>\n${bars}\n</svg>\n`;
}
export function noteText(code:string,lang:string):string{return (CONFIG.notes[code]||{})[lang]||code;}
