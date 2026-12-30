import Link from "next/link";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { ProductGrid } from "@/components/ProductGrid";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 4);
  const bestSellers = PRODUCTS.filter((product) => product.badge === "Bestseller").slice(0, 4);

  return (
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE COMMERCE EXPERIENCE, REIMAGINED</div>
          <h1>Good finds.<br /><span>Better decisions.</span></h1>
          <p className="hero-lede">A calmer way to discover what you need. Explore thoughtful picks, get help choosing, and check out without the friction.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/discover">Explore collection <Icon name="arrow-up-right" /></Link>
            <Link className="button button-quiet" href="/assistant"><Icon name="sparkles" /> Ask the shopping assistant</Link>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><i>A</i><i>M</i><i>R</i></div><span>Thoughtful picks for everyday living</span><span className="proof-star">★★★★★</span></div>
        </div>
        <div className="hero-art" aria-label="Featured products">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-label"><span>CURATED FOR YOU</span><strong>Less scrolling.<br />More finding.</strong></div>
          <div className="art-product art-headphones"><span>01 / SOUND</span><div className="product-emoji">🎧</div><strong>Quiet moments</strong><small>Audio essentials</small></div>
          <div className="art-product art-watch"><span>02 / EVERYDAY</span><div className="product-emoji">⌚</div><strong>Time well spent</strong><small>Wearable tech</small></div>
          <div className="art-sticker"><Icon name="sparkles" /><span>Picked<br />with care</span></div>
        </div>
      </section>

      <section className="trust-strip"><div><strong>Curated choices</strong><span>Quality over noise</span></div><div><strong>Helpful guidance</strong><span>Choose with confidence</span></div><div><strong>Easy checkout</strong><span>Simple from start to finish</span></div><div><strong>Made for mobile</strong><span>Shop wherever you are</span></div></section>

      <section className="section-wrap section-block">
        <div className="section-heading"><div><div className="eyebrow">A GOOD PLACE TO START</div><h2>Browse by your mood.</h2><p>Find your next favourite in a few thoughtful collections.</p></div><Link className="text-link" href="/discover">View everything <Icon name="arrow-up-right" /></Link></div>
        <div className="category-grid">{CATEGORIES.slice(0, 4).map((category) => <Link href={`/discover?category=${category.slug}`} className={`category-tile category-${category.slug}`} key={category.slug}><span>{category.emoji}</span><div><strong>{category.name}</strong><small>{category.description}</small></div><Icon name="arrow-up-right" /></Link>)}</div>
      </section>

      <section className="section-wrap section-block">
        <div className="section-heading"><div><div className="eyebrow">THE SHORTLIST</div><h2>Worth a closer look.</h2><p>A few standouts we think you&apos;ll love.</p></div><Link className="text-link" href="/discover">Shop all picks <Icon name="arrow-up-right" /></Link></div>
        <ProductGrid products={featured} />
      </section>

      <section className="assistant-banner section-wrap"><div className="assistant-orb"><Icon name="sparkles" /></div><div><div className="eyebrow">A LITTLE HELP GOES A LONG WAY</div><h2>Tell us what you&apos;re looking for.</h2><p>Our shopping assistant helps narrow down the options based on your needs and budget.</p></div><Link className="button button-dark" href="/assistant">Find my fit <Icon name="arrow-up-right" /></Link></section>

      <section className="section-wrap section-block"><div className="section-heading"><div><div className="eyebrow">LOVED FOR A REASON</div><h2>Customer favourites.</h2></div><Link className="text-link" href="/discover">Explore more <Icon name="arrow-up-right" /></Link></div><ProductGrid products={bestSellers} /></section>
    </main>
  );
}
