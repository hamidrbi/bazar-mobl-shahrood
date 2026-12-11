export const instagram = "https://www.instagram.com/bazare_moble_shahrood/";
export const categories = [
  ["comfort","مبلمان راحتی","آرامش خانه"],["classic","مبلمان کلاسیک","خطوط ماندگار"],
  ["royal","مبلمان سلطنتی","جزئیات فاخر"],["modern","مبلمان مدرن","فرم‌های معاصر"],
  ["bedroom","سرویس خواب","فضای آرام"],["dining","میز ناهارخوری","میزبانی در خانه"],
  ["tv","میز تلویزیون","نظم در نشیمن"],["coffee","میز جلو مبلی","سطحی برای زندگی"],
  ["side","میز عسلی","جزئیات کاربردی"],["console","آینه و کنسول","ورودی روشن"],
  ["shoe","جاکفشی","ورودی مرتب"],["rugs","فرش","گرمای بافت"],
  ["art","تابلو","قاب نگاه"],["decor","ساعت و اکسسوری دکوراتیو","لمس نهایی"]
].map(([id,name,line],index)=>({id,name,line,image:"/images/item-"+index+".webp",index}));
export const colors = [{name:"استخوانی",hex:"#d8c8b6"},{name:"زیتونی",hex:"#747650"},{name:"گردویی",hex:"#594133"},{name:"دودی",hex:"#596064"}];
export const styles = ["مدرن","کلاسیک","سلطنتی","مینیمال"];
const names = [
  ["هامون","آوند","نیوا","روشا"],["ارغوان","مهتاب","مهراز","آبان"],
  ["ترنج","شکوه","طوبی","شمسه"],["ویرا","روکا","آوین","ژرفا"],
  ["آرام","نهال","مهر","راز"],["دارا","آترین","نارون","راش"],
  ["دیدار","آتیه","باراد"],["گردا","پرگار","سِنا"],["کنار","گِرد","چکاو"],
  ["رواق","پرتو","آینه‌زار"],["دهلیز","آستان","باران"],["نقش","بوستان","باربد"],
  ["افق","خط‌نگار","سایه"],["زمان","چارسو","ریتم"]
];
export const products=categories.flatMap((category)=>names[category.index].map((name,i)=>{
  const kind=category.index, color=colors[(kind+i)%colors.length];
  const material=kind<4?["بافت کتانی","مخمل","پارچه بوکله","بافت کتانی"][i]:kind===11?"پشم":kind===12?"بوم و چوب":kind===13?"فلز و سرامیک":kind===7&&i===0?"سنگ تراورتن":"چوب و روکش گردو";
  const seats=kind<4?2+i:kind===5?4+i*2:kind===4?2:0;
  const width=(kind<4?160:kind===4?150:kind===5?130:kind===11?160:60)+i*20;
  const depth=kind<4?92:kind===4?205:kind===11?230:kind===5?85:42;
  const height=kind===11?1:kind===8?47:kind<4?85:74;
  return {id:category.id+"-"+(i+1),name,category,color,material,seats,width,depth,height,style:styles[kind===1?1:kind===2?2:(i+kind)%2===0?0:3],image:category.image,price:(kind<6?18+kind*4:4+kind*0.8)*1e6+i*3500000};
}));
export type Product=typeof products[number];
export const collections=[
  {id:"living",name:"نشیمن آرام",line:"حجم‌های نرم و رنگ‌های طبیعی برای گفتگوهای طولانی.",ids:["comfort","modern","coffee","side"]},
  {id:"sleep",name:"اتاقی برای آرامش",line:"چوب گرم و بافت‌های ملایم برای ساعت‌های استراحت.",ids:["bedroom","art"]},
  {id:"table",name:"آیین میزبانی",line:"پیشنهادهایی برای جمع‌های روزمره و مهمانی‌های طولانی.",ids:["dining","console"]},
  {id:"decor",name:"نقش و جزئیات",line:"فرش، نور و اکسسوری‌هایی که اجزای خانه را به هم پیوند می‌دهند.",ids:["rugs","art","decor"]}
];
export const fa=(number:number)=>new Intl.NumberFormat("fa-IR",{maximumFractionDigits:2}).format(number);
export const normalize=(text:string)=>text.normalize("NFKC").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064b-\u065f]/g,"").replace(/[\s\u200c]+/g," ").trim().toLowerCase();
export function matches(product:Product, value:string){
  const words=normalize(value).split(" ");
  const fields=normalize([product.name,product.category.name,product.style,product.material,product.color.name].join(" "));
  return words.every(word=>fields.includes(word));
}
export function installments(price:number, deposit:number, months:number, rate:number, fees:number){
  if(![price,deposit,months,rate,fees].every(Number.isFinite)||price<=0||deposit<0||deposit>price||!Number.isInteger(months)||months<1||months>60||rate<0||rate>100||fees<0) return null;
  const principal=price-deposit;
  const monthlyRate=rate/1200;
  const payment=monthlyRate ? principal*monthlyRate/(1-Math.pow(1+monthlyRate,-months))+fees/months : (principal+fees)/months;
  return { principal,payment,total:deposit+payment*months,interest:payment*months-principal-fees };
}
