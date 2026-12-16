
import {
  Search, Headphones, MessageCircle, Laptop, Monitor,
  Server, Keyboard, ShieldCheck, Truck, BadgeCheck,
  ArrowRight, ChevronDown
} from "lucide-react";

const waNumber = "6281803125323";
const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Pernak Pernik Gadget, saya ingin bertanya tentang produk.")}`;

const categories = [
  {
    name: "Laptop",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "PC & Workstation",
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Server",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Aksesoris",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=85"
  }
];

const benefits = [
  { icon: ShieldCheck, title: "Produk", detail: "Bergaransi" },
  { icon: Truck, title: "Pengiriman", detail: "Cepat & Aman" },
  { icon: BadgeCheck, title: "Produk", detail: "Original" },
  { icon: Headphones, title: "Support", detail: "Profesional" }
];

export default function Home() {
  return (
    <main className="site">

      <header className="header">
        <div className="header-main container">

          <a href="#" className="brand">
            <img src="/logo-pg.png" alt="Pernak Pernik Gadget" />
            <span>
              <strong>Pernak Pernik Gadget</strong>
              <small>LAPTOP · PC · SERVER</small>
            </span>
          </a>

          <form className="search-box" action="#kategori">
            <input
              type="search"
              placeholder="Cari produk..."
              aria-label="Cari produk"
            />
            <button aria-label="Cari">
              <Search size={19}/>
            </button>
          </form>

          <div className="header-actions">
            <a href={waLink} target="_blank" rel="noreferrer" aria-label="Customer Service">
              <Headphones size={23}/>
            </a>
            <a href={waLink} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle size={23}/>
            </a>
          </div>
        </div>

        <nav className="navigation">
          <div className="container nav-inner">
            <a href="#">Beranda</a>
            <a href="#kategori">Kategori <ChevronDown size={13}/></a>
            <a href="#promo">Promo</a>
            <a href="#tentang">Tentang Kami</a>
            <a href="#kontak">Kontak</a>
          </div>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-bg-shape"></div>

        <div className="hero-copy">
          <h1>
            Upgrade Your
            <span>Productivity</span>
          </h1>
          <p>
            Dapatkan laptop, PC dan server terbaik
            untuk mendukung aktivitas Anda.
          </p>
          <a className="primary-button" href="#kategori">
            Lihat Produk <ArrowRight size={17}/>
          </a>
        </div>

        <div className="hero-products">
          <img
            className="hero-laptop"
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=90"
            alt="Laptop"
          />
          <img
            className="hero-pc"
            src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=90"
            alt="Desktop PC"
          />
        </div>
      </section>

      <section className="categories container" id="kategori">
        {categories.map((item) => (
          <a href={waLink} className="category-card" key={item.name}>
            <div className="category-image">
              <img src={item.image} alt={item.name}/>
            </div>
            <strong>{item.name}</strong>
          </a>
        ))}
      </section>

      <section className="benefits container" id="tentang">
        {benefits.map(({icon: Icon, title, detail}) => (
          <div className="benefit" key={title}>
            <span className="benefit-icon"><Icon size={23}/></span>
            <span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
          </div>
        ))}
      </section>

      <section className="bottom-banner container" id="promo">
        <div className="banner-brand">
          <h2>Pernak Pernik Gadget</h2>
          <p>LAPTOP · PC · SERVER</p>
        </div>
        <div className="banner-divider"></div>
        <div className="banner-message">
          <strong>Pilihan Tepat</strong>
          <span>Untuk Kebutuhan Teknologi Anda</span>
        </div>
        <a href={waLink} target="_blank" rel="noreferrer" aria-label="Hubungi kami">
          <ArrowRight size={21}/>
        </a>
      </section>

      <section className="extra-content container" id="kontak">
        <h2>Solusi Teknologi untuk Anda</h2>
        <p>Laptop, PC, workstation, server dan aksesoris komputer original dengan layanan terpercaya.</p>
        <a href={waLink} target="_blank" rel="noreferrer" className="primary-button">
          Hubungi Kami <ArrowRight size={16}/>
        </a>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Pernak Pernik Gadget. All rights reserved.
      </footer>

    </main>
  );
}
