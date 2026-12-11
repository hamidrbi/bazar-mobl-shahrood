"use client";
import {useState} from "react";
import {Plus} from "lucide-react";
import {Action,Photo} from "./ui";
export function Look({detail=false}:{detail?:boolean}){
 const options=detail?[
  {label:"تکیه‌گاه",id:"comfort-1",x:44,y:39,copy:"تکیه‌گاه پهن، فرم یکپارچه و نشیمن عمیق برای استراحت."},
  {label:"پارچه",id:"comfort-1",x:54,y:64,copy:"بافت روشن با حجم‌های نرم؛ نمونه پارچه را در نور خانه بررسی کنید."},
  {label:"پایه و قاب",id:"comfort-1",x:62,y:83,copy:"بازشو پایین نشیمن بر دسترسی برای نظافت اثر می‌گذارد."},
 ]:[
  {label:"مبل راحتی",id:"comfort-1",x:31,y:59,copy:"یک مبل روشن می‌تواند نقطه شروع چیدمان روی زمینه چوبی باشد."},
  {label:"میز جلو مبلی",id:"coffee-1",x:46,y:77,copy:"میز گرد مسیر عبور بین نشیمن و پرده را نرم‌تر می‌کند."},
  {label:"فرش",id:"rugs-1",x:64,y:88,copy:"فرش ستون اصلی چیدمان است. اندازه را با فاصله پایه‌ها بسنجید."},
 ];
 const [active,setActive]=useState(0);
 const option=options[active];
 return <div className="look-layout"><div className="look-photo"><Photo src={detail?"/images/item-0.webp":"/images/hero.webp"} alt={detail?"تصویر نمونه مبل راحتی":"چیدمان نمونه نشیمن با مبل، میز و فرش"}/>{options.map((o,i)=><button key={o.label} className="hotspot" style={{left:o.x+"%",top:o.y+"%"}} aria-label={o.label} aria-pressed={active===i} onClick={()=>setActive(i)}><Plus size={18}/></button>)}</div><div className="look-info" aria-live="polite"><h3>{option.label}</h3><p>{option.copy}</p><Action href={`/product/${option.id}/`} variant="outline">مشاهده مدل نمونه</Action></div></div>
}
