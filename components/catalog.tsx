"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {Heart,Scale,Eye,LayoutGrid,List,X,Share2,ZoomIn} from "lucide-react";
import {categories,colors,fa,matches,products,styles,type Product} from "@/data/catalog";
import {useStored} from "./chrome";
import {Action,Photo} from "./ui";
export function ProductActions({id}:{id:string}){
  const [favorites,saveFavorites]=useStored<string[]>("bazar-favorites",[]);
  const [comparison,saveComparison]=useStored<string[]>("bazar-compare",[]);
  const [notice,setNotice]=useState("");
  const favored=favorites.includes(id), compared=comparison.includes(id);
  return <div className="product-actions">
    <button className="icon-btn" type="button" aria-label="علاقه‌مندی" aria-pressed={favored} title="علاقه‌مندی" onClick={()=>saveFavorites(favored?favorites.filter(x=>x!==id):[...favorites,id])}><Heart size={20} fill={favored?"currentColor":"none"}/></button>
    <button className="icon-btn" type="button" aria-label="افزودن به مقایسه" aria-pressed={compared} title="مقایسه" onClick={()=>{if(!compared&&comparison.length>=4){setNotice("حداکثر ۴ محصول قابل مقایسه است.");return}setNotice("");saveComparison(compared?comparison.filter(x=>x!==id):[...comparison,id])}}><Scale size={20}/></button>
    {notice&&<small role="status">{notice}</small>}
  </div>
}
export function ProductCard({product:p,quick}:{product:Product;quick?:(p:Product)=>void}){
  return <article className="product-card"><Link className="product-image" href={`/product/${p.id}/`}><Photo src={p.image} alt={p.category.name+"، تصویر سبک نمونه"}/></Link>
    <div className="product-info"><div><p>{p.category.name} / {p.style}</p><h3><Link href={`/product/${p.id}/`}>{p.name}</Link></h3><small>استعلام قیمت</small></div><div><ProductActions id={p.id}/>{quick&&<button type="button" className="icon-btn" aria-label={"نمای سریع "+p.name} onClick={()=>quick(p)}><Eye size={19}/></button>}</div></div>
  </article>
}
export function ProductGrid({items}:{items:Product[]}){return <div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>}
export function Catalog({category="",search=false}:{category?:string;search?:boolean}){
  const blank={q:"",category,style:"",color:"",material:"",seats:"",max:"",sort:""};
  const [filters,setFilters]=useState(blank);
  const [list,setList]=useState(false);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [selected,setSelected]=useState<Product|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    if(search){const value=new URLSearchParams(location.search).get("q")||""; queueMicrotask(()=>setFilters(f=>({...f,q:value})))}
  },[search]);
  const items=products.filter(p=>matches(p,filters.q)&&(!filters.category||p.category.id===filters.category)&&(!filters.style||p.style===filters.style)&&(!filters.color||p.color.name===filters.color)&&(!filters.material||p.material===filters.material)&&(!filters.seats||p.seats===Number(filters.seats))&&(!filters.max||p.price<=Number(filters.max)*1e6));
  if(filters.sort==="lowest")items.sort((a,b)=>a.price-b.price);
  if(filters.sort==="highest")items.sort((a,b)=>b.price-a.price);
  function filter(key:keyof typeof blank,value:string){setFilters(f=>({...f,[key]:value}))}
  const options=(values:string[])=>values.map(value=><option key={value} value={value}>{value}</option>);
  return <><div className="catalog-layout"><aside className="filters" aria-label="فیلتر محصولات">
    <h2>پالایش کاتالوگ</h2><button className="mobile-filter-toggle chip" type="button" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={()=>setFiltersOpen(open=>!open)}>{filtersOpen?"بستن فیلترها":"جستجو و فیلتر محصولات"}</button><div id="catalog-filters" className={filtersOpen?"filter-fields expanded":"filter-fields"}>
    <label>جستجو<input value={filters.q} onChange={e=>filter("q",e.target.value)} placeholder="مثلاً مبل مدرن"/></label>
    <label>دسته‌بندی<select value={filters.category} onChange={e=>filter("category",e.target.value)}><option value="">همه دسته‌ها</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label>سبک<select value={filters.style} onChange={e=>filter("style",e.target.value)}><option value="">همه سبک‌ها</option>{options(styles)}</select></label>
    <label>رنگ<select value={filters.color} onChange={e=>filter("color",e.target.value)}><option value="">همه رنگ‌ها</option>{options(colors.map(c=>c.name))}</select></label>
    <label>جنس<select value={filters.material} onChange={e=>filter("material",e.target.value)}><option value="">همه متریال‌ها</option>{options([...new Set(products.map(p=>p.material))])}</select></label>
    <label>ظرفیت<select value={filters.seats} onChange={e=>filter("seats",e.target.value)}><option value="">همه ظرفیت‌ها</option>{[2,3,4,5,6,8,10].map(n=><option key={n} value={n}>{fa(n)} نفر</option>)}</select></label>
    <label>سقف قیمت نمونه (میلیون تومان)<input type="number" min="0" value={filters.max} onChange={e=>filter("max",e.target.value)}/></label>
    <button className="button outline" onClick={()=>setFilters(blank)}>پاک کردن فیلترها</button></div>
  </aside><div><div className="catalog-toolbar"><span role="status">{fa(items.length)} مدل نمونه</span><div className="row"><label className="sr-only" htmlFor="sort">مرتب‌سازی</label><select id="sort" value={filters.sort} onChange={e=>filter("sort",e.target.value)}><option value="">پیش‌فرض</option><option value="lowest">قیمت نمونه صعودی</option><option value="highest">قیمت نمونه نزولی</option></select><button className="icon-btn" onClick={()=>setList(false)} aria-label="نمای شبکه‌ای" aria-pressed={!list}><LayoutGrid size={18}/></button><button className="icon-btn" onClick={()=>setList(true)} aria-label="نمای فهرست" aria-pressed={list}><List size={18}/></button></div></div>
    {items.length?<div className={list?"product-grid list":"product-grid"}>{items.map(p=><ProductCard key={p.id} product={p} quick={item=>{setSelected(item);dialog.current?.showModal()}}/>)}</div>:<p className="empty">مدلی با این فیلترها پیدا نشد. رنگ یا دسته‌بندی را تغییر دهید.</p>}
  </div></div><dialog ref={dialog} className="overlay" aria-label="نمای سریع محصول"><button className="close" aria-label="بستن" onClick={()=>dialog.current?.close()}><X/></button>{selected&&<><h2>{selected.name}</h2><Photo src={selected.image} alt={selected.category.name}/><p>{selected.style} / {selected.material}</p><div className="row"><ProductActions id={selected.id}/><Action href={`/product/${selected.id}/`}>جزئیات محصول</Action></div></>}</dialog></>
}
export function Gallery({product:p}:{product:Product}){
  const ref=useRef<HTMLDialogElement>(null);
  const [detail,setDetail]=useState(false);
  const [shared,setShared]=useState("");
  async function share(){try{if(navigator.share){await navigator.share({title:p.name,url:location.href});return}await navigator.clipboard.writeText(location.href);setShared("پیوند کپی شد.")}catch{setShared("پیوند در نوار نشانی مرورگر در دسترس است.")}}
  return <div><button className={detail?"gallery-main detail":"gallery-main"} aria-label="باز کردن تصویر بزرگ" onClick={()=>ref.current?.showModal()}><Photo src={p.image} alt={p.category.name+"، تصویر نمونه"}/><span><ZoomIn size={23}/></span></button><div className="row gallery-controls"><button className="chip" aria-pressed={!detail} onClick={()=>setDetail(false)}>نمای کلی</button><button className="chip" aria-pressed={detail} onClick={()=>setDetail(true)}>بزرگ‌نمایی جزئیات</button><button className="icon-btn" aria-label="اشتراک‌گذاری" onClick={share}><Share2 size={17}/></button><small role="status">{shared}</small></div><dialog className="overlay image-dialog" ref={ref} aria-label="نمای بزرگ تصویر"><button className="close" aria-label="بستن" onClick={()=>ref.current?.close()}><X/></button><Photo src={p.image} alt={p.category.name}/></dialog></div>
}
export function Saved({compare=false}:{compare?:boolean}){
  const [ids,save]=useStored<string[]>(compare?"bazar-compare":"bazar-favorites",[]);
  const items=ids.flatMap(id=>products.find(p=>p.id===id)??[]);
  if(!items.length)return <div className="empty"><p>هنوز محصولی انتخاب نشده است.</p><Action href="/products/">مشاهده کاتالوگ</Action></div>;
  const fields:[string,(p:Product)=>string][]=[["قیمت نمونه",p=>fa(p.price)+" تومان"],["سبک",p=>p.style],["متریال",p=>p.material],["عرض × عمق × ارتفاع (سانتی‌متر)",p=>[p.width,p.depth,p.height].map(fa).join(" × ")],["ظرفیت",p=>p.seats?fa(p.seats)+" نفر":"—"]];
  return <><div className="row saved-bar"><span>{fa(items.length)} محصول</span><button className="button outline" onClick={()=>save([])}>پاک کردن همه</button></div>{compare?<div className="table-scroll"><table><caption className="sr-only">مقایسه مشخصات نمونه</caption><thead><tr><th>ویژگی</th>{items.map(p=><th key={p.id}><Link href={`/product/${p.id}/`}>{p.name}</Link><button className="icon-btn" aria-label={"حذف "+p.name} onClick={()=>save(ids.filter(x=>x!==p.id))}><X size={16}/></button></th>)}</tr></thead><tbody>{fields.map(([label,read])=><tr key={label} className={new Set(items.map(read)).size>1?"different":""}><th scope="row">{label}</th>{items.map(p=><td key={p.id}>{read(p)}</td>)}</tr>)}</tbody></table></div>:<ProductGrid items={items}/>}</>
}
