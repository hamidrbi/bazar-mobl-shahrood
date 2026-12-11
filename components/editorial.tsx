import Link from "next/link";
import {ArrowUpLeft} from "lucide-react";
import {articles,faq} from "@/data/content";
import {collections,categories} from "@/data/catalog";
import {Photo,Action} from "./ui";
export function Faq(){return <div className="faq">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
export function JournalGrid({limit=articles.length}:{limit?:number}){return <div className="journal-grid">{articles.slice(0,limit).map(a=><article key={a.id}><Link href={`/article/${a.id}/`}><Photo src={`/images/item-${a.image}.webp`} alt={"تصویر نمونه برای "+a.title}/><h3>{a.title}</h3><span className="textlink">خواندن مطلب <ArrowUpLeft size={17}/></span></Link></article>)}</div>}
export function Collections(){return <div className="collection-rows">{collections.map(c=><section className="collection-row" key={c.id}><Photo src={categories.find(x=>x.id===c.ids[0])!.image} alt={c.name}/><div><h2>{c.name}</h2><p>{c.line}</p><Action href={`/collection/${c.id}/`} variant="outline">مشاهده مجموعه</Action></div></section>)}</div>}
export function MaterialLibrary({compact=false}:{compact?:boolean}){return <div className="materials-grid"><Photo src="/images/item-14.webp" alt="نمای نزدیک از مجموعه نمونه پارچه و بافت"/><div><dl className="specs"><div><dt>کتانی</dt><dd>بافت مات برای نور طبیعی</dd></div><div><dt>مخمل</dt><dd>پرز جهت‌دار و سایه‌روشن</dd></div><div><dt>بوکله</dt><dd>سطح برجسته و نرم</dd></div><div><dt>گردو</dt><dd>رگه‌های گرم برای قاب یا پایه</dd></div></dl><Action href={compact?"/materials/":"/configurator/"} variant="outline">{compact?"ورود به کتابخانه":"آزمایش در شخصی‌ساز"}</Action></div></div>}
