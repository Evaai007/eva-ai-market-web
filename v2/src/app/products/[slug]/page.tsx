import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { catalogProducts } from "@/lib/catalog";

export function generateStaticParams() {
  return catalogProducts.map(product => ({ slug: product.slug }));
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = catalogProducts.find(item => item.slug === slug);
  if (!product) notFound();
  const Icon = product.Icon;
  return <main className="product-detail-page">
    <div className="catalog-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span>{product.name}</div>
    <Link className="back-to-catalog" href="/products"><ArrowLeft size={15}/> Back to products</Link>
    <section className="product-detail-card">
      <div className="product-detail-main"><div className="product-detail-icon"><Icon size={42}/></div><span className="catalog-product-badge">{product.badge}</span><h1>{product.name}</h1><p className="product-detail-subtitle">{product.description}</p><div className="product-detail-price"><span>Pricing</span><b>Contact for current price</b><small>Final price and availability must be confirmed on the live listing.</small></div><div className="product-detail-actions"><a href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer" className="detail-primary">Ask about this product <ArrowRight size={16}/></a><Link href="/products" className="detail-secondary">Browse more</Link></div></div>
      <aside className="product-detail-aside"><div className="detail-trust-icon"><ShieldCheck size={23}/></div><h2>Before you order</h2>{product.details.map(item => <p key={item}><CheckCircle2 size={16}/>{item}</p>)}</aside>
    </section>
    <p className="catalog-disclaimer">This is a category-level demo listing, not a live offer. Confirm product identity, terms, price, availability and delivery details before payment.</p>
  </main>;
}
