import {sitePath} from "@/lib/site-path";
import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {Action,PageHead,Photo,SectionHead} from "@/components/ui";
import {Catalog,Gallery,ProductActions,ProductGrid,Saved} from "@/components/catalog";
import {Collections,Faq,JournalGrid,MaterialLibrary} from "@/components/editorial";
import {Inquiry,Installments,StyleQuiz} from "@/components/decision-tools";
import {Room} from "@/components/room";
import {Look} from "@/components/look";
import {Studio} from "@/components/studio";
import {categories,collections,fa,instagram,products} from "@/data/catalog";
import {articles} from "@/data/content";
const pages:Record<string,[string,string,React.ReactNode]>={
  products:["کاتالوگ مبلمان","مدل‌های نمونه را بر اساس فضا، سبک و متریال پیدا کنید.",<Catalog key="catalog"/>],
  collections:["مجموعه‌ها","چهار نگاه به چیدمان بخش‌های مختلف خانه.",<Collections key="collections"/>],
  search:["نتایج جستجو","نام، نوع محصول، رنگ یا سبک را وارد کنید.",<Catalog key="search" search/>],
  wishlist:["علاقه‌مندی‌ها","مدل‌هایی که برای بررسی بیشتر کنار گذاشته‌اید.",<Saved key="saved"/>],
  compare:["مقایسه محصولات","تا چهار مدل نمونه را کنار هم بررسی کنید.",<Saved key="compare" compare/>],
  studio:["استودیو سه‌بعدی","مدل مفهومی را بچرخانید و جزئیات فرم و متریال را بررسی کنید.",<div key="studio"><Studio/><div className="row stage-actions"><Action href="/configurator/" variant="outline">شخصی‌سازی و ذخیره ترکیب</Action><Action href="/room-planner/" variant="outline">طراحی پلان اتاق</Action></div></div>],
  configurator:["شخصی‌سازی مبل","رنگ، پارچه و پایه را ترکیب کنید و نتیجه را در مدل نمونه ببینید.",<Studio key="config" config/>],
  materials:["کتابخانه متریال","انتخاب بافت و رنگ را با نور، استفاده روزمره و متریال اتاق هماهنگ کنید.",<MaterialLibrary key="materials"/>],
  "room-planner":["استودیو طراحی اتاق","پلان دوبعدی اتاق را با ابعاد تقریبی بسازید و جای مبلمان را مشخص کنید.",<Room key="room"/>],
  "shop-the-look":["این چیدمان را کشف کنید","روی علامت‌های تصویر بزنید و قطعات چیدمان را جداگانه بررسی کنید.",<Look key="look"/>],
  installments:["محاسبه‌گر اقساط","برآورد آزمایشی را با مبلغ، مدت و نرخ دلخواه محاسبه کنید.",<Installments key="calc"/>],
  inquiry:["آماده‌سازی درخواست استعلام","مدل، رنگ و راه تماس را در یک متن قابل کپی جمع کنید.",<Inquiry key="inquiry"/>],
  consultation:["مشاوره دکوراسیون","ابعاد فضا، کاربری و رنگ‌های دلخواه را برای گفتگو با مجموعه مشخص کنید.",<Inquiry key="consult" consult/>],
  "style-quiz":["آزمون سبک دکوراسیون","با پاسخ به هشت پرسش، مدل‌های نمونه نزدیک به سلیقه‌تان را ببینید.",<StyleQuiz key="quiz"/>],
  journal:["مجلهٔ خانه و دکوراسیون","راهنمای اندازه‌گیری، چیدمان، انتخاب پارچه و نگهداری مبلمان.",<JournalGrid key="journal"/>],
  faq:["پرسش‌های متداول","راهنمای استفاده از دمو، انتخاب مبلمان و پیگیری استعلام.",<Faq key="faq"/>],
  showroom:["بازدید از نمایشگاه شاهرود","برای هماهنگی ساعت بازدید و تأیید نشانی با مجموعه در ارتباط باشید.",<div key="showroom" className="look-layout"><Photo src="/images/item-15.webp" alt="تصویر مفهومی نمایشگاه مبلمان"/><div><h2>پیش از بازدید</h2><p>ابعاد اتاق و راه ورودی را یادداشت کنید و تصویری از کف و پرده همراه داشته باشید. برای بررسی مدل‌ها و نشانی دقیق، از مسیر معرفی‌شدهٔ مجموعه استفاده کنید.</p><Action href={instagram}>هماهنگی در اینستاگرام</Action></div></div>],
  about:["درباره نمایشگاه دیجیتال","طرح پیشنهادی آزمایشی برای بازار مبل و فرش شاهرود.",<div key="about" className="prose"><h2>انتخاب، پیش از دیدار حضوری</h2><p>این نمایشگاه دیجیتال برای مرور چیدمان، مقایسه ابعاد و تست ترکیب رنگ طی آماده‌سازی یک بازدید حضوری طراحی شده است. اطلاعات کاتالوگ و تصاویر برای بررسی تجربه طراحی آماده شده‌اند.</p><p>طراحی و توسعه توسط HAMID.IWEB.</p><Action href="/showroom/">راهنمای بازدید</Action></div>],
  contact:["تماس با مجموعه","برای هماهنگی بازدید یا پیگیری قیمت با مجموعه گفتگو کنید.",<div key="contact" className="prose"><h2>پیگیری از طریق اینستاگرام</h2><p>اگر درباره مدل خاصی سؤال دارید، ابتدا خلاصه انتخاب را در صفحه استعلام آماده کنید. برای هماهنگی بازدید، ساعت کار و نشانی دقیق را از مجموعه بپرسید.</p><div className="row"><Action href={instagram}>رفتن به اینستاگرام</Action><Action href="/inquiry/" variant="outline">آماده‌سازی استعلام</Action></div></div>],
  privacy:["حریم خصوصی دمو","داده‌های انتخاب و متن درخواست در مرورگر پردازش می‌شوند.",<div key="privacy" className="prose"><h2>ذخیرهٔ محلی</h2><p>علاقه‌مندی، مقایسه، طرح، ترکیب و تاریخچه جستجو در LocalStorage این دستگاه می‌مانند. برای حذف همه موارد می‌توانید داده‌های این وب‌سایت را از تنظیمات مرورگر پاک کنید.</p><h2>فرم‌ها و لینک بیرونی</h2><p>متن فرم برای پیش‌نمایش موقت استفاده می‌شود و با بستن صفحه از دسترس خارج می‌شود. در صورت باز کردن پیوند اینستاگرام، سیاست حریم خصوصی آن سرویس اعمال خواهد شد.</p></div>],
  terms:["شرایط استفاده از دمو","کاتالوگ، طراحی‌ها و قیمت‌های درج‌شده برای ارزیابی تجربه کاربری آماده شده‌اند.",<div key="terms" className="prose"><h2>اطلاعات کاتالوگ</h2><p>موجودی، قیمت، ابعاد و شرایط فروش هر کالا را پیش از تصمیم خرید از مجموعه پیگیری کنید. اعداد محاسبه‌گر برآورد ریاضی ورودی‌های شما هستند.</p><h2>استعلام و مشاوره</h2><p>ساخت پیش‌نمایش به شما یک متن قابل کپی می‌دهد. پیگیری درخواست به انتخاب شما و از طریق برقراری ارتباط با مجموعه انجام می‌شود.</p></div>],
};
export const dynamicParams=false;
export function generateStaticParams(){return [
  ...Object.keys(pages).map(page=>({segments:[page]})),
  ...categories.map(c=>({segments:["category",c.id]})),
  ...products.map(p=>({segments:["product",p.id]})),
  ...collections.map(c=>({segments:["collection",c.id]})),
  ...articles.map(a=>({segments:["article",a.id]})),
]}
type Props={params:Promise<{segments:string[]}>};
function lookup(segments:string[]){
  const [type,id]=segments;
  if(segments.length===1)return Object.hasOwn(pages,type)?pages[type][0]:undefined;
  if(segments.length!==2)return undefined;
  if(type==="product")return products.find(p=>p.id===id)?.name;
  if(type==="category")return categories.find(c=>c.id===id)?.name;
  if(type==="collection")return collections.find(c=>c.id===id)?.name;
  if(type==="article")return articles.find(a=>a.id===id)?.title;
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {segments}=await params;const title=lookup(segments);
  return {title,alternates:{canonical:sitePath("/"+segments.join("/")+"/")},openGraph:{title}};
}
export default async function Route({params}:Props){
  const {segments}=await params;
  const title=lookup(segments);if(!title)notFound();
  const [type,id]=segments;
  if(!id){const [,description,content]=pages[type];return <><PageHead title={title} description={description}/><section className="wrap section page-content">{content}</section></>}
  if(type==="category")return <><PageHead title={title} description="مدل‌های آزمایشی این دسته را مرور و با هم مقایسه کنید."/><section className="wrap section page-content"><Catalog category={id}/></section></>;
  if(type==="collection"){
    const c=collections.find(c=>c.id===id)!;
    return <><PageHead title={title} description={c.line}/><section className="wrap section page-content"><ProductGrid items={products.filter(p=>c.ids.includes(p.category.id))}/></section></>;
  }
  if(type==="article"){
    const a=articles.find(a=>a.id===id)!;
    return <><PageHead title={title}/><article className="wrap section prose"><Photo src={`/images/item-${a.image}.webp`} alt={"تصویر نمونه برای "+title}/>{a.sections.map(([t,p])=><section key={t}><h2>{t}</h2><p>{p}</p></section>)}<Action href="/journal/" variant="outline">بازگشت به مجله</Action></article></>;
  }
  const p=products.find(p=>p.id===id)!;
  return <><PageHead title={title} description={p.category.name+" / مدل کاتالوگ آزمایشی"}/><section className="wrap section product-detail">
    <Gallery product={p}/><div><Link className="textlink" href={`/category/${p.category.id}/`}>{p.category.name}</Link><h2>{p.name}</h2><p>مدلی برای بررسی سبک {p.style} با رنگ پیشنهادی {p.color.name}. ابعاد نمونه را با فضای خانه و مسیر ورودی مقایسه کنید.</p><ProductActions id={p.id}/><dl className="specs"><div><dt>متریال نمونه</dt><dd>{p.material}</dd></div><div><dt>ابعاد تقریبی (سانتی‌متر)</dt><dd>{[p.width,p.depth,p.height].map(fa).join(" × ")}</dd></div><div><dt>ظرفیت</dt><dd>{p.seats?fa(p.seats)+" نفر":"—"}</dd></div><div><dt>رنگ پیشنهادی</dt><dd>{p.color.name}</dd></div><div><dt>قیمت</dt><dd>استعلام قیمت</dd></div></dl><div className="row product-cta"><Action href={`/inquiry/?product=${p.id}`}>استعلام قیمت</Action><Action href="/consultation/" variant="outline">مشاوره</Action>{["comfort-1","comfort-2"].includes(p.id)&&<Action href="/configurator/" variant="outline">انتخاب پارچه در مدل سه‌بعدی</Action>}</div></div>
  </section><section className="wrap section"><SectionHead title="مدل‌های مرتبط"/><ProductGrid items={products.filter(x=>x.category.id===p.category.id&&x.id!==p.id)}/></section></>;
}
