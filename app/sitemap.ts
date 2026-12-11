import {siteOrigin,sitePath} from "@/lib/site-path";
import type {MetadataRoute} from "next";
import {articles} from "@/data/content";
import {categories,collections,products} from "@/data/catalog";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
  const pages=["/","/products/","/collections/","/studio/","/materials/","/showroom/","/journal/","/about/","/contact/","/faq/"];
  return [...pages,...categories.map(x=>`/category/${x.id}/`),...collections.map(x=>`/collection/${x.id}/`),...products.map(x=>`/product/${x.id}/`),...articles.map(x=>`/article/${x.id}/`)].map(path=>({url:new URL(sitePath(path),siteOrigin).href}));
}
