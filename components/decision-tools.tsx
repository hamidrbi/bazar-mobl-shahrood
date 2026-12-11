"use client";
import {useState,type FormEvent} from "react";
import {colors,fa,installments,instagram,products,styles} from "@/data/catalog";
import {Action} from "./ui";
export function Installments(){
  const [values,setValues]=useState(["45000000","15000000","12","12","0"]);
  const labels=["مبلغ خرید (تومان)","پیش‌پرداخت (تومان)","تعداد ماه","نرخ سالانه (%)","هزینه اضافی (تومان)"];
  const [price,deposit,months,rate,fees]=values.map(Number);
  const output=values.some(x=>x==="")?null:installments(price,deposit,months,rate,fees);
  const summary=output?`برآورد نمونه برای خرید ${fa(price)} تومان، پیش‌پرداخت ${fa(deposit)} تومان و ${fa(months)} قسط ${fa(output.payment)} تومانی. لطفاً شرایط واقعی را اعلام کنید.`:"";
  return <div className="tool-split"><div className="tool-panel"><h3>فرض‌های محاسبه</h3><p>همه اعداد نمونه‌اند. قسط ثابت با نرخ ماهانهٔ معادل یک‌دوازدهم نرخ اسمی سالانه محاسبه می‌شود.</p>{labels.map((label,i)=><label key={label}>{label}<input type="number" min={i===0||i===2?1:0} max={i===2?60:i===3?100:undefined} step={i===3?".01":"1"} value={values[i]} onChange={e=>setValues(prev=>prev.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div>
  <div className="tool-panel" aria-live="polite"><h3>برآورد پرداخت</h3>{output?<><div className="figure">{fa(output.payment)} <small>تومان در ماه</small></div><dl className="specs"><div><dt>مانده اصل بدهی</dt><dd>{fa(output.principal)} تومان</dd></div><div><dt>سود نمونه</dt><dd>{fa(output.interest)} تومان</dd></div><div><dt>مجموع با پیش‌پرداخت</dt><dd>{fa(output.total)} تومان</dd></div></dl><div className="stack-bar" role="img" aria-label="نمودار تقسیم هزینه">{[deposit,output.principal,output.interest,fees].map((n,i)=><span key={i} style={{width:100*n/output.total+"%"}}/>)}</div><p className="legend">پیش‌پرداخت · اصل بدهی · سود · هزینه جانبی</p><details><summary>جدول {fa(months)} قسط</summary><table><thead><tr><th>ماه</th><th>پرداخت (تومان)</th></tr></thead><tbody>{Array.from({length:months},(_,i)=><tr key={i}><td>{fa(i+1)}</td><td>{fa(output.payment)}</td></tr>)}</tbody></table></details><Action href={"/inquiry/?note="+encodeURIComponent(summary)}>آماده‌سازی استعلام</Action></>:<p role="alert">مبلغ خرید باید مثبت، پیش‌پرداخت حداکثر برابر مبلغ خرید و مدت بین ۱ تا ۶۰ ماه باشد. نرخ را بین ۰ تا ۱۰۰ و هزینه را نامنفی وارد کنید.</p>}</div></div>
}
const questions=[
  ["سبک دلخواه",...styles],["رنگ دلخواه",...colors.map(c=>c.name)],
  ["مساحت تقریبی","تا ۱۲ متر","۱۲ تا ۲۵ متر","بیش از ۲۵ متر"],
  ["نوع محصول","مبلمان نشیمن","سرویس خواب","ناهارخوری","فرش و دکور"],
  ["تعداد اعضای خانواده","۱ تا ۲ نفر","۳ تا ۴ نفر","۵ نفر یا بیشتر"],
  ["بودجه نمونه","تا ۲۰ میلیون","۲۰ تا ۴۰ میلیون","بیش از ۴۰ میلیون"],
  ["اولویت انتخاب","راحتی","ظاهر"],["نوع استفاده","روزمره","مهمانی","استراحت"]
];
export function StyleQuiz(){
  const [answers,setAnswers]=useState<number[]>([]);
  const [step,setStep]=useState(0);
  const [done,setDone]=useState(false);
  const question=questions[step];
  const [style,color,size,kind,people,budget,priority,usage]=answers;
  const sets=[["comfort","classic","modern","royal"],["bedroom"],["dining"],["rugs","decor","art"]];
  const suggestions=done?products.map(p=>{
    const seatFit=p.seats>=([2,4,5][people]??2);
    const spaceFit=p.width<=[175,220,300][size];
    const budgetFit=p.price<=[20e6,40e6,Infinity][budget];
    const priorityFit=priority===0?/کتان|بوکله/.test(p.material):p.style!=="مینیمال";
    const usageFit=[["comfort","modern","rugs"],["classic","royal","dining"],["bedroom","comfort"]][usage].includes(p.category.id);
    return {p,score:(sets[kind].includes(p.category.id)?12:0)+(p.style===styles[style]?4:0)+(p.color.name===colors[color].name?3:0)+Number(seatFit)+Number(spaceFit)*2+Number(budgetFit)*3+Number(priorityFit)+Number(usageFit)}
  }).sort((a,b)=>b.score-a.score).slice(0,3):[];
  return <div className="tool-panel quiz">{done?<><h3>پیشنهادهای شما</h3><p>ترتیب پیشنهادها بر اساس تطابق دسته، بودجه، رنگ، سبک، اندازه و استفادهٔ مورد نظر شماست.</p><div className="row">{suggestions.map(({p})=><Action key={p.id} href={`/product/${p.id}/`} variant="outline">{p.name}</Action>)}</div><button className="chip" onClick={()=>{setAnswers([]);setStep(0);setDone(false)}}>شروع دوباره</button></>:<>
    <progress max={questions.length} value={step+1} aria-label="پیشرفت آزمون"/><p>پرسش {fa(step+1)} از {fa(questions.length)}</p><fieldset><legend>{question[0]}</legend><div className="row">{question.slice(1).map((text,i)=><label key={text} className="choice"><input type="radio" name={"step-"+step} checked={answers[step]===i} onChange={()=>setAnswers(prev=>Object.assign([...prev],{[step]:i}))}/>{text}</label>)}</div></fieldset><div className="row"><button className="button outline" disabled={!step} onClick={()=>setStep(step-1)}>قبلی</button><button className="button" disabled={answers[step]===undefined} onClick={()=>step===questions.length-1?setDone(true):setStep(step+1)}>{step===questions.length-1?"مشاهده نتیجه":"بعدی"}</button></div></>}</div>
}

export function Inquiry({consult=false}:{consult?:boolean}){
  const [preview,setPreview]=useState("");
  const [error,setError]=useState("");
  const [status,setStatus]=useState("");
  const [selected,setSelected]=useState<string[]>([]);
  const [defaultNote,setDefaultNote]=useState("");
  const [loaded,setLoaded]=useState(false);
  const [pick,setPick]=useState(products[0].id);
  function importSelection(){const qs=new URLSearchParams(location.search);const id=qs.get("product");if(id&&products.some(p=>p.id===id))setSelected([id]);setDefaultNote((qs.get("note")||"").slice(0,800));setLoaded(true)}
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);
    const { z } = await import("zod");
    const schema=z.object({name:z.string().trim().min(2).max(70),channel:z.enum(["اینستاگرام","تماس تلفنی"]),contact:z.string().trim().min(3).max(70),note:z.string().trim().max(800)});
    const result=schema.safeParse(Object.fromEntries(data));
    if(!result.success||(!consult&&!selected.length&&!String(data.get("note")||"").trim())){setPreview("");setError("نام، راه ارتباط و یک محصول یا توضیح درخواست وارد کنید.");return}
    const {name,channel,contact,note}=result.data;
    const valid=channel==="اینستاگرام"?/^@?[a-zA-Z0-9._]{2,30}$/.test(contact):/^[+۰-۹٠-٩\d ()-]{8,18}$/.test(contact);
    if(!valid){setPreview("");setError("راه ارتباط را به صورت شناسه اینستاگرام یا شماره تلفن وارد کنید.");return}
    const itemText=selected.map(id=>products.find(p=>p.id===id)?.name).join("، ");
    setError("");setStatus("");setPreview([`سلام. برای ${consult?"مشاوره دکوراسیون":"استعلام خرید"} پیام می‌دهم.`,itemText&&"مدل‌های نمونه: "+itemText,"رنگ درخواستی: "+data.get("color"),"متریال درخواستی: "+data.get("material"),note,"نام: "+name,"روش تماس: "+channel+"، "+contact].filter(Boolean).join("\n"));
  }
  return <div className="tool-split"><form className="tool-panel" onSubmit={submit}><p>متن استعلام روی همین صفحه آماده می‌شود. از دادهٔ نمونه استفاده کنید.</p>
    {!loaded&&<button type="button" className="chip" onClick={importSelection}>بارگذاری انتخاب از صفحه قبل</button>}
    <div className="row"><select aria-label="انتخاب محصول" value={pick} onChange={e=>setPick(e.target.value)}>{products.map(p=><option key={p.id} value={p.id}>{p.name} / {p.category.name}</option>)}</select><button type="button" className="chip" onClick={()=>setSelected(old=>old.includes(pick)?old:[...old,pick])}>افزودن مدل</button></div>
    <div className="row">{selected.map(id=><button type="button" className="chip" key={id} onClick={()=>setSelected(old=>old.filter(x=>x!==id))}>حذف {products.find(p=>p.id===id)?.name}</button>)}</div>
    <label>رنگ<select name="color"><option>نیاز به راهنمایی</option>{colors.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
    <label>متریال<select name="material"><option>نیاز به راهنمایی</option>{["بافت کتانی","مخمل","پارچه بوکله","چوب و روکش گردو"].map(m=><option key={m}>{m}</option>)}</select></label>
    <label>توضیحات<textarea key={defaultNote} name="note" maxLength={800} defaultValue={defaultNote} rows={3}/></label>
    <label>نام نمونه<input name="name" required minLength={2} maxLength={70} autoComplete="off"/></label>
    <label>روش ارتباط<select name="channel"><option>اینستاگرام</option><option>تماس تلفنی</option></select></label>
    <label>شناسه یا شماره نمونه<input name="contact" required minLength={3} maxLength={70} autoComplete="off" dir="ltr"/></label>
    {error&&<p role="alert">{error}</p>}<button className="button">ساخت پیش‌نمایش</button>
  </form><div className="tool-panel"><h3>پیش‌نمایش درخواست</h3>{preview?<><pre className="preview">{preview}</pre><div className="row"><button className="button" onClick={async()=>{try{await navigator.clipboard.writeText(preview);setStatus("متن کپی شد.")}catch{setStatus("می‌توانید متن بالا را دستی کپی کنید.")}}}>کپی متن</button><Action href={instagram} variant="outline">باز کردن اینستاگرام</Action></div><p role="status">{status}</p></>:<p>با تکمیل فرم، متن قابل کپی اینجا نمایش داده می‌شود.</p>}</div></div>
}
