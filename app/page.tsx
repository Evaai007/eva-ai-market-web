import Link from "next/link";
import { ProductCatalog } from "@/app/components/product-catalog";

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i /> GLOBAL DIGITAL MARKETPLACE</span>
            <h1>Power your work with <span>AI.</span></h1>
            <p>Discover digital AI services with clear pricing, reliable support and a smooth buying experience.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/catalog">Explore products <span>↗</span></Link>
              <a className="button button-outline" href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">Talk to support</a>
            </div>
            <div className="hero-proof"><span>✓ Clear product information</span><span>✓ Global customer support</span><span>✓ Secure account access</span></div>
          </div>
          <div className="hero-visual" aria-label="EVA AI marketplace illustration">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="visual-panel"><span className="visual-label">EVA DIGITAL MARKET</span><div className="visual-symbol">E</div><strong>AI tools.<br />One marketplace.</strong><small>Explore · Compare · Connect</small></div>
            <span className="float-tag tag-top">AI SERVICES</span><span className="float-tag tag-bottom">GLOBAL ACCESS</span>
          </div>
        </div>
      </section>
      <section className="trust-strip"><div className="container trust-items"><span>Curated digital services</span><span>Transparent USD pricing</span><span>Support when you need it</span></div></section>
      <section className="container section-space">
        <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Popular products</h2><p>Explore the live catalog from EVA AI MARKET.</p></div><Link href="/catalog" className="text-link">View all products ↗</Link></div>
        <ProductCatalog limit={6} />
      </section>
      <section className="container support-banner"><div><span className="eyebrow">HERE TO HELP</span><h2>Need help choosing a service?</h2><p>Our support team can help with product availability and questions.</p></div><a className="button button-primary" href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">Contact support ↗</a></section>
    </>
  );
}
