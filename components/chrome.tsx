"use client";
import {sitePath} from "@/lib/site-path";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpLeft, Heart, Menu, Search, X, Scale, Camera} from "lucide-react";
import {categories,fa,instagram,matches,products} from "@/data/catalog";
export function useStored<T>(key:string,initial:T){
  const fallback=JSON.stringify(initial);
  const raw=useSyncExternalStore(
    (listener)=>{window.addEventListener("storage",listener);return()=>window.removeEventListener("storage",listener)},
    ()=>localStorage.getItem(key)??fallback,()=>fallback);
  let value:T;
  try{value=JSON.parse(raw) as T}catch{value=initial}
  function save(next:T){localStorage.setItem(key,JSON.stringify(next));window.dispatchEvent(new Event("storage"))}
  return [value,save] as const;
}
export function Brand(){return <Link className="brand" href="/"><span className="mark" aria-hidden="true"><i/><i/><i/></span><span>بازار مبل و فرش شاهرود<small lang="en" dir="ltr">Bazar Mobl Shahrood</small></span></Link>}
const nav=[["/","خانه"],["/products/","محصولات"],["/collections/","مجموعه‌ها"],["/studio/","استودیو طراحی"],["/installments/","خرید اقساطی"],["/journal/","مجله"],["/about/","درباره ما"],["/contact/","تماس"]];
export function Header(){
  const [mode,setMode]=useState<"search"|"menu"|"catalog"|null>(null);
  const [query,setQuery]=useState("");
  const [history,setHistory]=useStored<string[]>("bazar-history",[]);
  const [favorites]=useStored<string[]>("bazar-favorites",[]);
  const [comparison]=useStored<string[]>("bazar-compare",[]);
  const [scrolled,setScrolled]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>35);update();
    window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update);
  },[]);
  useEffect(()=>{const el=dialog.current;if(mode&&!el?.open)el?.showModal();if(!mode&&el?.open)el.close()},[mode]);
  const results=query.trim()?products.filter(p=>matches(p,query)).slice(0,5):products.slice(0,3);
  function remember(){const term=query.trim();if(term)setHistory([term,...history.filter(x=>x!==term)].slice(0,6))}
  return <><a href="#main" className="skip">رفتن به محتوا</a><header className={scrolled?"site-header solid":"site-header"}>
    <Brand/><nav aria-label="ناوبری اصلی">{nav.map(([href,label])=>href==="/products/"?<button key={href} onClick={()=>setMode("catalog")} aria-haspopup="dialog">{label} <span aria-hidden>⌄</span></button>:<Link key={href} href={href}>{label}</Link>)}</nav>
    <div className="header-actions"><button title="جستجو" aria-label="جستجو" onClick={()=>setMode("search")}><Search size={19}/></button><Link title="علاقه‌مندی‌ها" aria-label={"علاقه‌مندی‌ها "+fa(favorites.length)} href="/wishlist/"><Heart size={19}/>{favorites.length>0&&<sup>{fa(favorites.length)}</sup>}</Link><Link className="compare-header" title="مقایسه" aria-label={"مقایسه "+fa(comparison.length)} href="/compare/"><Scale size={19}/>{comparison.length>0&&<sup>{fa(comparison.length)}</sup>}</Link><Link className="header-cta" href="/consultation/">مشاوره خرید</Link><button className="mobile-toggle" aria-label="منو" onClick={()=>setMode("menu")}><Menu size={23}/></button></div>
  </header><dialog ref={dialog} className={mode==="menu"?"overlay mobile-menu":"overlay"} onCancel={()=>setMode(null)} onClose={()=>setMode(null)} aria-label={mode==="search"?"جستجوی محصولات":"ناوبری"}>
  <button className="close" aria-label="بستن" onClick={()=>setMode(null)}><X/></button>
  {mode==="menu"&&<nav aria-label="منوی موبایل">{[...nav,["/compare/","مقایسه"],["/consultation/","مشاوره خرید"]].map(([href,label])=><Link key={href} href={href} onClick={()=>setMode(null)}>{label}<ArrowUpLeft size={17}/></Link>)}</nav>}
  {mode==="catalog"&&<><h2>دنیای مبلمان</h2><Link className="textlink" href="/products/" onClick={()=>setMode(null)}>همه محصولات <ArrowUpLeft size={16}/></Link><div className="mega">{categories.map(c=><Link key={c.id} href={`/category/${c.id}/`} onClick={()=>setMode(null)}><Image unoptimized src={sitePath(c.image)} alt="" width="90" height="65"/>{c.name}</Link>)}</div></>}
  {mode==="search"&&<><h2>جستجوی محصولات</h2><form action={sitePath("/search/")} className="searchbox" onSubmit={()=>{remember();setMode(null)}}><input autoFocus name="q" value={query} onChange={e=>setQuery(e.target.value)} aria-label="نام، دسته، رنگ یا سبک" placeholder="نام، دسته، رنگ یا سبک"/><button className="button">جستجو</button></form>
    {!query&&history.length>0&&<div className="row"><span>جستجوهای قبلی</span>{history.map(x=><button className="chip" key={x} onClick={()=>setQuery(x)}>{x}</button>)}<button className="chip" onClick={()=>setHistory([])}>پاک کردن</button></div>}
    <div className="search-results">{results.map(p=><Link key={p.id} href={`/product/${p.id}/`} onClick={()=>{remember();setMode(null)}}><Image unoptimized src={sitePath(p.image)} alt="" width="70" height="55"/><span>{p.name}<small>{p.category.name}</small></span><ArrowUpLeft size={17}/></Link>)}{!results.length&&<p role="status">محصولی با این عبارت پیدا نشد.</p>}</div></>}
  </dialog></>;
}
export function Footer(){return <footer className="footer"><div className="wrap footer-grid"><div><Brand/><p>طرح پیشنهادی آزمایشی برای نمایشگاه دیجیتال مبلمان و دکوراسیون شاهرود.</p><a className="textlink" href={instagram}><Camera size={18}/> اینستاگرام مجموعه</a></div><div><h3>کشف و انتخاب</h3>{[["/products/","کاتالوگ"],["/collections/","مجموعه‌ها"],["/materials/","متریال"],["/room-planner/","طراحی اتاق"],["/shop-the-look/","چیدمان نمونه"]].map(([h,l])=><Link key={h} href={h}>{l}</Link>)}</div><div><h3>همراهی در خرید</h3>{[["/inquiry/","آماده‌سازی استعلام"],["/consultation/","درخواست مشاوره"],["/showroom/","بازدید از نمایشگاه"],["/faq/","سوالات متداول"]].map(([h,l])=><Link key={h} href={h}>{l}</Link>)}</div><div><h3>اطلاعات دمو</h3><Link href="/privacy/">حریم خصوصی</Link><Link href="/terms/">شرایط استفاده</Link><Link href="/contact/">تماس با مجموعه</Link></div></div><div className="wrap footer-end"><span>بازار مبل و فرش شاهرود</span><span dir="ltr">Design & Development · HAMID.IWEB</span></div></footer>}
