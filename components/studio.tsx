"use client";
import {Component,useRef,useState,type ReactNode} from "react";
import dynamic from "next/dynamic";
import {Box,Maximize2,RotateCcw} from "lucide-react";
import {colors} from "@/data/catalog";
import {useStored} from "./chrome";
import {Action,Photo} from "./ui";
const Scene=dynamic(()=>import("./sofa-scene"),{ssr:false,loading:()=> <p className="scene-loading" role="status">در حال بارگذاری مدل…</p>});
const defaults={color:0,base:"#594133",fabric:"بافت کتانی",model:"هامون",light:1,room:"#d8c8b6"};
const woods=[["#594133","گردو"],["#9a7359","بلوط گرم"],["#282623","زغالی"]];
export const fabrics=["بافت کتانی","مخمل","پارچه بوکله"];
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
export function Studio({config=false}:{config?:boolean}){
  const [values,set]=useState(defaults);
  const [supported,setSupported]=useState<boolean|null>(null);
  const [active,setActive]=useState(false);
  const [camera,setCamera]=useState(0);
  const [angle,setAngle]=useState("نمای روبه‌رو");
  const [status,setStatus]=useState("");
  const [saved,save]=useStored<typeof defaults|null>("bazar-config",null);
  const stage=useRef<HTMLDivElement>(null);
  const color=colors[values.color];
  const base=woods.find(w=>w[0]===values.base)?.[1];
  const note=`مدل نمونه ${values.model}، رنگ ${color.name}، پارچه ${values.fabric}، پایه ${base}`;
  function launch(){try{const canvas=document.createElement("canvas");const gl=canvas.getContext("webgl2",{failIfMajorPerformanceCaveat:true});setSupported(Boolean(gl));gl?.getExtension("WEBGL_lose_context")?.loseContext()}catch{setSupported(false)}setActive(true)}
  const visual=<div className={"studio-visual "+(angle==="نمای جزئیات"?"zoomed":"")} style={{backgroundColor:values.room}}>
    <Photo src={"/images/item-"+(values.model==="هامون"?"0":"3")+".webp"} alt="تصویر مرجع مبل نمونه"/>
    {config&&<div className="finish-preview"><span style={{backgroundColor:color.hex}}>{color.name}</span><span style={{backgroundColor:values.base}}>{base}</span><span>{values.fabric}</span></div>}
  </div>;
  return <div className="studio-grid"><div><div className="stage" ref={stage}>{active&&supported?<SceneBoundary key={camera} fallback={visual}><Scene color={color.hex} base={values.base} fabric={values.fabric} model={values.model} light={values.light} room={values.room}/></SceneBoundary>:visual}</div>
    <div className="row stage-actions">{!active&&<button className="button" onClick={launch}><Box size={18}/> فعال‌سازی مدل سه‌بعدی</button>}
    {active&&supported?<><button className="chip" onClick={()=>setCamera(x=>x+1)}><RotateCcw size={17}/> بازنشانی دوربین</button><button className="chip" onClick={()=>setActive(false)}>بازگشت به تصویر</button></>:<button className="chip" onClick={()=>setAngle(angle==="نمای روبه‌رو"?"نمای جزئیات":"نمای روبه‌رو")}>{angle==="نمای روبه‌رو"?"بزرگ‌نمایی جزئیات تصویر":"بازگشت به نمای روبه‌رو"}</button>}
    <button className="chip" onClick={async()=>{try{if(!stage.current?.requestFullscreen)throw Error();await stage.current.requestFullscreen()}catch{setStatus("نمای تمام‌صفحه در این مرورگر در دسترس نیست.")}}}><Maximize2 size={17}/> تمام‌صفحه</button></div>
    {active&&!supported&&<p role="status">WebGL در دسترس نیست. تصویر مرجع و نمونهٔ رنگ‌ها نمایش داده می‌شوند.</p>}
    <p className="quiet">مدل سه‌بعدی مفهومی و تصاویر مرجع برای دمو ساخته شده‌اند.</p>
  </div><div className="tool-panel"><h3>{config?"ترکیب دلخواه":"تنظیمات استودیو"}</h3>
    <label>مدل نمونه<select value={values.model} onChange={e=>set({...values,model:e.target.value})}><option>هامون</option><option>آوند</option></select></label>
    <fieldset><legend>رنگ پارچه</legend><div className="swatches">{colors.map((c,i)=><button key={c.name} className="swatch" aria-pressed={i===values.color} onClick={()=>set({...values,color:i})}><span style={{background:c.hex}}/>{c.name}</button>)}</div></fieldset>
    <label>جنس پارچه<select value={values.fabric} onChange={e=>set({...values,fabric:e.target.value})}>{fabrics.map(f=><option key={f}>{f}</option>)}</select></label>
    <label>پایه<select value={values.base} onChange={e=>set({...values,base:e.target.value})}>{woods.map(([hex,name])=><option key={hex} value={hex}>{name}</option>)}</select></label>
    <label>نور محیط<input type="range" min=".25" max="1.5" step=".05" value={values.light} onChange={e=>set({...values,light:Number(e.target.value)})}/></label>
    <label>پس‌زمینه<select value={values.room} onChange={e=>set({...values,room:e.target.value})}><option value="#d8c8b6">بژ گرم</option><option value="#e5e0d9">سنگ روشن</option><option value="#50564d">زیتونی تیره</option></select></label>
    <p className="studio-summary" aria-live="polite">{note}</p><div className="row">
    {config&&<><button className="button" onClick={()=>{save(values);setStatus("ترکیب در مرورگر ذخیره شد.")}}>ذخیره ترکیب</button><button className="chip" disabled={!saved} onClick={()=>{if(saved)set(saved)}}>باز کردن ترکیب</button></>}
    <button className="chip" onClick={()=>{set(defaults);setCamera(x=>x+1);setStatus("تنظیمات اولیه بازگردانده شد.")}}>بازنشانی</button></div>
    <p role="status">{status}</p><Action href={"/inquiry/?product="+(values.model==="هامون"?"comfort-1":"comfort-2")+"&note="+encodeURIComponent(note)} variant="outline">استعلام همین ترکیب</Action>
  </div></div>
}
