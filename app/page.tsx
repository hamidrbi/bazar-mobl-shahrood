import {sitePath} from "@/lib/site-path";
import Link from "next/link";
import {ArrowDown,ArrowUpLeft,Box,Camera,Layers,Move,SlidersHorizontal} from "lucide-react";
import {Action,Photo,SectionHead} from "@/components/ui";
import {ProductGrid} from "@/components/catalog";
import {Look} from "@/components/look";
import {Installments,StyleQuiz} from "@/components/decision-tools";
import {Faq,MaterialLibrary,JournalGrid} from "@/components/editorial";
import {categories,collections,instagram,products} from "@/data/catalog";
import Reveal from "@/components/reveal";
export default function Home(){
  return <div className="home">
    <Reveal/>
    <section className="home-hero" aria-labelledby="hero-title">
      <picture><source media="(max-width: 700px)" srcSet={sitePath("/images/hero-small.webp")}/><img className="hero-photo" src={sitePath("/images/hero.webp")} alt="فضای نمونه نشیمن، مبل روشن و میز سنگی در کنار دیوار گردویی" width="1680" height="1120" fetchPriority="high"/></picture>
      <div className="hero-tone"/><div className="hero-copy wrap"><p className="hero-overline"><span/> نمایشگاه دیجیتال مبلمان و دکوراسیون</p><h1 id="hero-title">خانه‌ای که<br/>شایسته شماست.</h1><p className="hero-subtitle">تجربه‌ای متفاوت از انتخاب مبلمان، زیبایی و آرامش.</p><div className="row"><Action href="/collections/" variant="gold">کشف مجموعه‌ها</Action><Action href="/showroom/" variant="ghost">بازدید از نمایشگاه</Action></div></div>
      <div className="hero-end wrap"><a href="#intro"><ArrowDown size={16}/> آغاز بازدید</a><span>طرح پیشنهادی آزمایشی</span></div>
    </section>
    <section className="intro wrap section" id="intro"><div className="intro-title"><span className="gold-line"/><h2>از انتخاب مبلمان<br/>تا شکل‌دادن به خانه.</h2></div><div><p>بازار مبل و فرش شاهرود، از زاویه‌ای تازه. مبلمان، فرش و جزئیات دکوراسیون را در کنار هم ببینید، بافت‌ها را مقایسه کنید و ترکیبی بسازید که به فضای شما بخورد.</p><Action href="/about/" variant="outline">درباره نمایشگاه دیجیتال</Action></div></section>
    <section className="wrap section category-section"><SectionHead title="خانه، فضا به فضا"><Link href="/products/" className="textlink">همه دسته‌بندی‌ها <ArrowUpLeft size={17}/></Link></SectionHead><div className="editorial-categories">{[0,4,5,11].map(i=>{const c=categories[i];return <Link key={c.id} href={`/category/${c.id}/`}><Photo src={c.image} alt={c.name+" در چیدمان نمونه"}/><div><h3>{c.name}</h3><span>{c.line}</span></div><ArrowUpLeft size={19}/></Link>})}</div></section>
    <Feature title={collections[0].name} text={collections[0].line} image="/images/item-3.webp" alt="مبل مدرن زیتونی" href="/collection/living/" cta="مشاهده مجموعه منتخب" dark/>
    <section className="wrap section"><SectionHead title="تازه‌های کاتالوگ نمونه"><Link href="/products/" className="textlink">مشاهده همه محصولات <ArrowUpLeft size={17}/></Link></SectionHead><ProductGrid items={[products[1],products[13],products[19],products[24]]}/></section>
    <section className="wrap section"><SectionHead title="نگاهی نزدیک‌تر به مبل هامون"/><Look detail/></section>
    <section className="dark section"><div className="wrap studio-intro"><Photo src="/images/item-0.webp" alt="تصویر مرجع استودیو مدل سه‌بعدی"/><div><Box size={28}/><p className="latin" dir="ltr">Bazar Mobl 3D Studio</p><h2>از هر زاویه ببینید.</h2><p>مدل نمونه را بچرخانید و اثر نور، پایه و پوشش را روی فرم مبلمان ببینید.</p><Action href="/studio/" variant="gold">ورود به استودیو سه‌بعدی</Action></div></div></section>
    <section className="wrap section"><SectionHead title="کتابخانه متریال"/><MaterialLibrary compact/></section>
    <Feature title="پارچه و پایه به انتخاب شما" text="از کتانی روشن تا مخمل زیتونی. ترکیب را در مدل نمونه ببینید و برای استعلام آماده کنید." image="/images/item-14.webp" alt="نمونهٔ بافت و رنگ پارچه مبلمان" href="/configurator/" cta="شخصی‌سازی مبل"/>
    <section className="wrap section"><SectionHead title="این چیدمان را کشف کنید"/><Look/></section>
    <div className="wrap collection-rows">
      {collections.map((c,i)=><section key={c.id} className="collection-row"><Photo src={categories[[0,4,5,11][i]].image} alt={c.name+"، تصویر نمونه"}/><div><h2>{c.name}</h2><p>{c.line}</p><Action href={`/collection/${c.id}/`} variant="outline">مشاهده مجموعه</Action></div></section>)}
    </div>
    <section className="wrap section"><SectionHead title="چیدمان را برای خانهٔ خودتان کامل کنید"/><div className="tool-nav"><Action href="/room-planner/" variant="outline"><Move size={18}/> ساخت پلان اتاق</Action><Action href="/shop-the-look/" variant="outline"><Layers size={18}/> دیدن ترکیب نمونه</Action><Action href="/configurator/" variant="outline"><SlidersHorizontal size={18}/> انتخاب پارچه و پایه</Action></div></section>
    <Feature title="خرید اقساطی؛ از برآورد تا استعلام" text="با یک برآورد نمونه، مبلغ پیش‌پرداخت و قسط ماهانه را بسنجید. شرایط واقعی را از مجموعه پیگیری کنید." image="/images/item-7.webp" alt="میز سنگی در دکوراسیون نمونه" href="/inquiry/" cta="آماده‌سازی متن استعلام" dark/>
    <section className="wrap section"><SectionHead title="محاسبه‌گر اقساط نمونه"/><Installments/></section>
    <section className="wrap section"><SectionHead title="سبک مناسب خانهٔ شما"/><StyleQuiz/></section>
    <section className="wrap section split-intro"><div><h2>کنار هم بهتر دیده می‌شوند.</h2><p>تا چهار مدل را با هم مقایسه کنید و اختلاف ابعاد، ظرفیت و متریال را ببینید.</p></div><Action href="/compare/" variant="outline">باز کردن مقایسه</Action></section>
    <Feature title="بازدید از نمایشگاه شاهرود" text="برای دیدن مبلمان در مقیاس واقعی، بررسی پارچه از نزدیک و امتحان کردن نشیمن برنامه‌ریزی کنید." image="/images/item-15.webp" alt="تصویر مفهومی از فضای نمایشگاه مبلمان" href="/showroom/" cta="راهنمای بازدید"/>
    <section className="wrap section split-intro"><div><h2>برای انتخاب با هم گفتگو کنیم.</h2><p>نوع فضا، اندازه و مدل‌های دلخواه را در پیش‌نمایش مشاوره مرتب کنید.</p></div><Action href="/consultation/">آماده‌سازی درخواست مشاوره</Action></section>
    <section className="wrap section"><SectionHead title="مجلهٔ خانه و دکوراسیون"><Link href="/journal/" className="textlink">همه مطالب <ArrowUpLeft size={17}/></Link></SectionHead><JournalGrid limit={3}/></section>
    <section className="wrap section"><SectionHead title="پرسش‌های متداول"/><Faq/></section>
    <section className="social section"><div className="wrap split-intro"><div><Camera size={28}/><h2>بازار مبل شاهرود در اینستاگرام</h2><p>برای گفتگو با مجموعه، پیگیری موجودی و هماهنگی بازدید.</p></div><Action href={instagram} variant="gold">رفتن به اینستاگرام</Action></div></section>
  </div>
}
function Feature({title,text,image,alt,href,cta,dark=false}:{title:string;text:string;image:string;alt:string;href:string;cta:string;dark?:boolean}){
  return <section className={dark?"feature dark":"feature feature-light"}><div className="feature-grid"><Photo src={image} alt={alt}/><div><h2>{title}</h2><p>{text}</p><Action href={href} variant={dark?"gold":"outline"}>{cta}</Action></div></div></section>;
}
