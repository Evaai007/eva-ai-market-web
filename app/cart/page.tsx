"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
type Product={id:string;name:string;price_usd:number|string;subtitle?:string;logo_url?:string};
export default function CartPage(){const [products,setProducts]=useState<Product[]>([]);const [ids,setIds]=useState<string[]>([]);const [loading,setLoading]=useState(true);
useEffect(()=>{const saved=JSON.parse(window.localStorage.getItem("eva-cart")||"[]");const list=Array.isArray(saved)?saved.filter((x):x is string=>typeof x==="string"):[];setIds(list);fetch("/api/catalog",{cache:"no-store"}).then(r=>r.json()).then(b=>setProducts((b.products||[]).filter((p:Product)=>list.includes(p.id)))).catch(()=>setProducts([])).finally(()=>setLoading(false));},[]);
function remove(id:string){const next=ids.filter(x=>x!==id);setIds(next);window.localStorage.setItem("eva-cart",JSON.stringify(next));setProducts(items=>items.filter(x=>x.id!==id));}
return <div className="container page-space"><div className="page-heading"><span className="eyebrow">EVA AI MARKET</span><h1>Shopping cart</h1><p>Your cart is stored on this device until checkout.</p></div>{loading?<div className="state-card">Loading cart…</div>:products.length===0?<div className="state-card">Your cart is empty. <Link href="/catalog">Browse products</Link></div>:<div className="account-panel">{products.map(p=><article className="account-row" key={p.id}><div><b>{p.name}</b><small>{p.subtitle}</small></div><div><strong>{new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(Number(p.price_usd||0))}</strong><div className="cart-row-actions"><button type="button" onClick={()=>remove(p.id)}>Remove</button><Link href={"/checkout?productId="+encodeURIComponent(p.id)}>Checkout</Link></div></div></article>)}</div>}</div>;
}
