import type {Metadata} from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/cormorant-garamond/500.css";
import "./style.css";
import {Footer,Header} from "@/components/chrome";
const title="بازار مبل و فرش شاهرود";
export const metadata:Metadata={
  metadataBase:new URL(process.env.SITE_URL||"http://localhost:3000"),
  title:{default:title,template:`%s | ${title}`},
  description:"طرح پیشنهادی آزمایشی نمایشگاه دیجیتال مبلمان و دکوراسیون در شاهرود. مجموعه‌ها، انتخاب متریال و شبیه‌سازی چیدمان خانه.",
  robots:{index:false,follow:false},
  openGraph:{title,locale:"fa_IR",type:"website",images:["/images/hero.webp"]},
  alternates:{canonical:"/"},
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body><Header/><main id="main">{children}</main><Footer/></body></html>}
