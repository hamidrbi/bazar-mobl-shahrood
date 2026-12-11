"use client";
import {useState} from "react";
import {RotateCw,Trash2} from "lucide-react";
import {products,fa,styles} from "@/data/catalog";
import {useStored} from "./chrome";
import {Action} from "./ui";
type Piece={key:number;id:string;x:number;y:number;rotation:number};
type Plan={room:string;style:string;width:number;height:number;wall:string;pieces:Piece[]};
const initial:Plan={room:"نشیمن",style:"مدرن",width:5,height:4,wall:"#e8ded0",pieces:[]};
export function Room(){
  const [saved,save]=useStored<Plan|null>("bazar-plan",null);
  const [plan,setPlan]=useState(initial);
  const [pick,setPick]=useState(products[0].id);
  const [active,setActive]=useState<number>();
  const [status,setStatus]=useState("");
  const selected=plan.pieces.find(p=>p.key===active);
  const patch=(key:number,update:Partial<Piece>)=>setPlan(p=>({...p,pieces:p.pieces.map(x=>x.key===key?{...x,...update}:x)}));
  const number=(field:"width"|"height",value:string)=>setPlan(p=>({...p,[field]:Number(value)}));
  const w=Math.min(12,Math.max(2,plan.width)), h=Math.min(12,Math.max(2,plan.height));
  const valid=plan.width>=2&&plan.width<=12&&plan.height>=2&&plan.height<=12;
  const summary=[`طرح ${plan.room}، ${plan.style}، ${fa(plan.width)} × ${fa(plan.height)} متر`,`رنگ دیوار ${plan.wall}`,...plan.pieces.map(item=>`${products.find(p=>p.id===item.id)?.name} در موقعیت ${fa(item.x)}٪، ${fa(item.y)}٪ با زاویه ${fa(item.rotation)} درجه`)].join("\n");
  function add(){const key=Date.now();setActive(key);setPlan(p=>({...p,pieces:[...p.pieces,{key,id:pick,x:50,y:50,rotation:0}]}))}
  return <div className="tool-split room-layout"><div className="tool-panel"><h3>مشخصات اتاق</h3><label>نوع اتاق<select value={plan.room} onChange={e=>setPlan({...plan,room:e.target.value})}><option>نشیمن</option><option>اتاق خواب</option><option>ناهارخوری</option></select></label><label>سبک<select value={plan.style} onChange={e=>setPlan({...plan,style:e.target.value})}>{styles.map(s=><option key={s}>{s}</option>)}</select></label>
  <div className="row"><label>عرض (متر)<input type="number" min="2" max="12" step=".1" value={plan.width} onChange={e=>number("width",e.target.value)}/></label><label>طول (متر)<input type="number" min="2" max="12" step=".1" value={plan.height} onChange={e=>number("height",e.target.value)}/></label></div><label>رنگ دیوار<input type="color" value={plan.wall} onChange={e=>setPlan({...plan,wall:e.target.value})}/></label>
  <label>قطعه مبلمان<select value={pick} onChange={e=>setPick(e.target.value)}>{products.map(p=><option key={p.id} value={p.id}>{p.name} / {p.category.name}</option>)}</select></label><button className="button" disabled={plan.pieces.length>=20} onClick={add}>افزودن به پلان</button>
  {selected&&<fieldset><legend>موقعیت قطعه انتخاب‌شده</legend><label>افقی<input type="range" min="0" max="100" value={selected.x} onChange={e=>patch(selected.key,{x:Number(e.target.value)})}/></label><label>عمودی<input type="range" min="0" max="100" value={selected.y} onChange={e=>patch(selected.key,{y:Number(e.target.value)})}/></label><div className="row"><button className="chip" onClick={()=>patch(selected.key,{rotation:(selected.rotation+45)%360})}><RotateCw size={17}/> چرخش ۴۵ درجه</button><button className="chip" onClick={()=>{setPlan({...plan,pieces:plan.pieces.filter(p=>p.key!==active)});setActive(undefined)}}><Trash2 size={17}/> حذف قطعه</button></div></fieldset>}</div>
  <div className="tool-panel"><h3>پلان {plan.room}</h3>{!valid&&<p role="alert">طول و عرض را بین ۲ تا ۱۲ متر وارد کنید.</p>}<div className="plan" style={{aspectRatio:w/h,backgroundColor:plan.wall}} onPointerMove={e=>{if(e.buttons!==1||!selected||!(e.target instanceof Element)||!e.target.hasPointerCapture(e.pointerId))return;const rect=e.currentTarget.getBoundingClientRect();patch(selected.key,{x:Math.round(Math.max(0,Math.min(100,(e.clientX-rect.left)/rect.width*100))),y:Math.round(Math.max(0,Math.min(100,(e.clientY-rect.top)/rect.height*100)))})}}>
    {plan.pieces.map(piece=>{const p=products.find(x=>x.id===piece.id);if(!p)return null;return <button key={piece.key} className="piece" aria-pressed={piece.key===active} onFocus={()=>setActive(piece.key)} onPointerDown={e=>{setActive(piece.key);e.currentTarget.setPointerCapture(e.pointerId)}} style={{left:piece.x+"%",top:piece.y+"%",width:Math.min(100,p.width/w)+"%",height:Math.min(100,p.depth/h)+"%",backgroundColor:p.color.hex,transform:`translate(-50%, -50%) rotate(${piece.rotation}deg)`}}>{p.name}</button>})}
  </div><p>قطعه را روی پلان بکشید یا با لغزنده‌ها جابه‌جا کنید.</p><div className="row"><button className="button" disabled={!valid} onClick={()=>{save(plan);setStatus("پلان در مرورگر ذخیره شد.")}}>ذخیره پلان</button><button className="chip" disabled={!saved} onClick={()=>{if(saved){setPlan(saved);setActive(undefined);setStatus("پلان ذخیره‌شده باز شد.")}}}>باز کردن طرح</button>{valid&&<Action href={"/consultation/?note="+encodeURIComponent(summary.slice(0,800))} variant="outline">مشاوره درباره این پلان</Action>}</div><p role="status">{status}</p></div></div>
}
