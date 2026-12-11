import {sitePath} from "@/lib/site-path";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpLeft} from "lucide-react";
export function Action({href,children,variant=""}:{href:string;children:React.ReactNode;variant?:string}){return <Link className={`button ${variant}`} href={href}>{children}<ArrowUpLeft size={17} aria-hidden/></Link>}
export function Photo({src,alt,className="",eager=false}:{src:string;alt:string;className?:string;eager?:boolean}){return <Image unoptimized className={`photo ${className}`} src={sitePath(src)} alt={alt} loading={eager?"eager":"lazy"} fetchPriority={eager?"high":undefined} width={eager?1680:480} height={eager?1120:320}/>}
export function SectionHead({title,children}:{title:string;children?:React.ReactNode}){return <div className="section-head"><h2>{title}</h2>{children}</div>}
export function PageHead({title,description}:{title:string;description?:string}){return <div className="page-head"><div className="wrap"><Link href="/">خانه</Link> <span aria-hidden> / </span><span>{title}</span><h1>{title}</h1>{description&&<p>{description}</p>}</div></div>}
