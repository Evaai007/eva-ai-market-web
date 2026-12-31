"use client";
import {ProductCatalog} from "@/app/components/product-catalog";
import {useLanguage} from "@/app/components/language-provider";
export default function CatalogPage(){const {language}=useLanguage();const bn=language==="bn";return <div className="container page-space"><div className="page-heading"><span className="eyebrow">EVA AI MARKET</span><h1>{bn?"প্রোডাক্ট ক্যাটালগ":"Product catalog"}</h1><p>{bn?"উপলব্ধ সার্ভিস দেখুন এবং বিস্তারিত জানতে প্রোডাক্ট খুলুন।":"Browse available services and open a product to see its information."}</p></div><ProductCatalog/></div>;}
