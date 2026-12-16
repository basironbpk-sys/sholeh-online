
import {
  ArrowRight, MessageCircle, Laptop, Monitor, Server,
  Headphones, ShieldCheck, Truck, BadgeCheck, Sparkles,
  Menu, ChevronRight
} from "lucide-react";

const waNumber = "6281803125323";
const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Pernak Pernik Gadget, saya ingin bertanya tentang produk.")}`;

const categories = [
  { name: "Laptop", desc: "Temukan laptop sesuai kebutuhan", icon: Laptop, number: "01" },
  { name: "PC & Workstation", desc: "Solusi komputasi profesional", icon: Monitor, number: "02" },
  { name: "Server", desc: "Infrastruktur untuk bisnis", icon: Server, number: "03" },
  { name: "Aksesoris", desc: "Lengkapi perangkat Anda", icon: Headphones, number: "04" },
];

const products = [
  {
    name: "Laptop Business Series",
    desc: "Laptop pilihan untuk produktivitas, pekerjaan, dan aktivitas harian.",
    tag: "POPULAR CATEGORY",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=90"
  },
  {
    name: "Desktop PC & Workstation",
    desc: "Performa andal untuk kebutuhan kantor, desain, dan profesional.",
    tag: "PROFESSIONAL",
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=90"
  },
  {
    name: "Server & Infrastructure",
    desc: "Perangkat server untuk mendukung kebutuhan operasional bisnis.",
    tag: "BUSINESS SOLUTION",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=90"
  },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <div className="container announcement-inner">
          <span>YOUR TRUSTED TECHNOLOGY PARTNER</span>
          <span>Original Products <i /> Reliable Warranty <i /> Secure Delivery</span>
        </div>
      </div>

      <header className="container nav">
        <a className="brand" href="#">
          <span className="brand-mark">P</span>
          <span className="brand-name">
            PERNAK PERNIK
            <strong>GADGET.</strong>
          </span>
        </a>

        <nav className="navlinks">
          <a href="#">Beranda</a>
          <a href="#kategori">Kategori</a>
          <a href="#produk">Produk</a>
          <a href="#tentang">Tentang Kami</a>
        </nav>

        <a className="btn btn-primary nav-cta" href={waLink} target="_blank" rel="noreferrer">
          <MessageCircle size={16} /> Hubungi Kami
        </a>
        <a className="mobile-contact" href={waLink} aria-label="WhatsApp">
          <MessageCircle size={21}/>
        </a>
      </header>

      <section className="container hero-wrap">
        <div className="hero">
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={14}/> TECHNOLOGY MADE SIMPLE</span>
            <h1>
              Temukan teknologi terbaik untuk <span>masa depan Anda.</span>
            </h1>
            <p>
              Solusi laptop, PC, workstation, dan server untuk mendukung
              produktivitas serta kebutuhan bisnis Anda.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#produk">
                Jelajahi Produk <ArrowRight size={17}/>
              </a>
              <a className="btn btn-outline" href={waLink} target="_blank" rel="noreferrer">
                Konsultasi Gratis
              </a>
            </div>
            <div className="hero-note">
              <ShieldCheck size={17}/>
              <span>Produk original dan layanan terpercaya</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit"></div>
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=90"
                alt="Perangkat teknologi dan laptop"
              />
            </div>
            <div className="floating-label">
              <span className="floating-icon"><BadgeCheck size={19}/></span>
              <span><strong>Quality You Can Trust</strong><small>Technology for everyone</small></span>
            </div>
            <span className="visual-decoration"></span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>EXPLORE OUR TECHNOLOGY COLLECTION</span>
          <a href="#kategori">SCROLL TO DISCOVER <ArrowRight size={14}/></a>
        </div>
      </section>

      <section className="container section" id="kategori">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>Temukan kategori pilihan.</h2>
            <p>Beragam perangkat teknologi untuk berbagai kebutuhan.</p>
          </div>
          <span className="heading-side">01 / CATEGORIES</span>
        </div>

        <div className="categories">
          {categories.map(({name, desc, icon: Icon, number}) => (
            <a className="category" href="#produk" key={name}>
              <div className="category-top">
                <span className="category-icon"><Icon size={24}/></span>
                <span className="category-number">{number}</span>
              </div>
              <strong>{name}</strong>
              <small>{desc}</small>
              <span className="category-arrow"><ArrowRight size={17}/></span>
            </a>
          ))}
        </div>
      </section>

      <section className="product-section" id="produk">
        <div className="container section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED FOR YOU</span>
              <h2>Technology essentials.</h2>
              <p>Temukan perangkat pilihan untuk mendukung aktivitas Anda.</p>
            </div>
            <span className="heading-side">02 / COLLECTION</span>
          </div>

          <div className="products">
            {products.map((p, index) => (
              <article className="product" key={p.name}>
                <div className="product-image">
                  <span className="product-tag">{p.tag}</span>
                  <img src={p.image} alt={p.name}/>
                  <span className="product-index">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <a href={`${waLink}&item=${encodeURIComponent(p.name)}`} target="_blank" rel="noreferrer">
                    Tanya ketersediaan <ArrowRight size={15}/>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="tentang">
        <div className="trust">
          <div className="trust-intro">
            <span className="eyebrow">WHY CHOOSE US</span>
            <h2>Lebih dari sekadar tempat membeli teknologi.</h2>
            <p>Kami hadir untuk membantu Anda menemukan perangkat yang tepat dengan pengalaman belanja yang nyaman dan terpercaya.</p>
            <a href={waLink} target="_blank" rel="noreferrer" className="trust-link">
              Kenali layanan kami <ArrowRight size={15}/>
            </a>
          </div>
          <div className="trust-grid">
            <div className="trust-item">
              <ShieldCheck size={25}/>
              <strong>Garansi Produk</strong>
              <span>Perlindungan sesuai ketentuan produk.</span>
            </div>
            <div className="trust-item">
              <BadgeCheck size={25}/>
              <strong>Produk Original</strong>
              <span>Produk dengan kualitas terpercaya.</span>
            </div>
            <div className="trust-item">
              <Truck size={25}/>
              <strong>Pengiriman Aman</strong>
              <span>Pengemasan untuk menjaga keamanan pesanan.</span>
            </div>
            <div className="trust-item">
              <MessageCircle size={25}/>
              <strong>Layanan Responsif</strong>
              <span>Siap membantu kebutuhan pelanggan.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container section contact-section" id="kontak">
        <div className="cta">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>Ready to upgrade your technology?</h2>
          <p>Ceritakan kebutuhan Anda. Kami siap membantu menemukan laptop, PC, atau server yang tepat.</p>
          <a className="btn btn-white" href={waLink} target="_blank" rel="noreferrer">
            <MessageCircle size={17}/> Hubungi melalui WhatsApp <ArrowRight size={16}/>
          </a>
          <span className="cta-decoration cta-decoration-one"></span>
          <span className="cta-decoration cta-decoration-two"></span>
        </div>
      </section>

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#">
              <span className="brand-mark">P</span>
              <span className="brand-name">PERNAK PERNIK<strong>GADGET.</strong></span>
            </a>
            <p>Solusi teknologi untuk kebutuhan personal, profesional, dan bisnis.</p>
          </div>
          <div className="footer-links">
            <strong>EXPLORE</strong>
            <a href="#kategori">Kategori</a>
            <a href="#produk">Produk</a>
            <a href="#tentang">Tentang Kami</a>
          </div>
          <div className="footer-links">
            <strong>CONTACT</strong>
            <a href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
            <span>Laptop · PC · Server</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Pernak Pernik Gadget. All rights reserved.</span>
          <span>TECHNOLOGY FOR EVERYONE.</span>
        </div>
      </footer>
    </main>
  );
}
