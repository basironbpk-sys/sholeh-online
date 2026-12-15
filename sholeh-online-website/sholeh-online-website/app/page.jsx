import { ArrowRight, MessageCircle, Laptop, Monitor, Server, Headphones, ShieldCheck, Truck, BadgeCheck, Sparkles } from "lucide-react";

const waNumber = "6281234567890"; // GANTI dengan nomor WhatsApp toko
const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Pernak Pernik Gadget, saya ingin bertanya tentang produk.")}`;

const categories = [
  { name: "Laptop", desc: "Beragam kebutuhan & merek", icon: Laptop },
  { name: "PC & Workstation", desc: "Komputer untuk kerja", icon: Monitor },
  { name: "Server", desc: "Solusi bisnis & jaringan", icon: Server },
  { name: "Aksesoris", desc: "Perlengkapan komputer", icon: Headphones },
];

const products = [
  { name: "Laptop Business Series", desc: "Pilihan laptop produktivitas untuk kerja, kuliah, dan aktivitas harian.", tag: "Pilihan populer", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85", price: "Hubungi kami" },
  { name: "Desktop PC & Workstation", desc: "Performa andal untuk kebutuhan kantor, desain, dan profesional.", tag: "Produktivitas", image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=900&q=85", price: "Hubungi kami" },
  { name: "Server & Infrastruktur", desc: "Perangkat server untuk mendukung operasional bisnis Anda.", tag: "Solusi bisnis", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", price: "Hubungi kami" },
];

export default function Home() {
  return (
    <main>
      <div className="topbar"><div className="container" style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><span>JUAL LAPTOP · PC · SERVER</span><span>Original 100% · Bergaransi · Terpercaya</span></div></div>
      <header className="container nav">
        <a className="brand" href="#"><span className="brand-mark">P</span>
          <span>PERNAK PERNIK<span style={{color:"#2459d3"}}> GADGET</span></span></a>
        <nav className="navlinks"><a href="#kategori">Kategori</a><a href="#produk">Produk</a><a href="#tentang">Tentang Kami</a><a href="#kontak">Kontak</a></nav>
        <a className="btn btn-primary" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Hubungi Kami</a>
      </header>

      <section className="container" style={{paddingTop:18}}>
        <div className="hero">
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={14}/> Solusi teknologi untuk kebutuhan Anda</span>
            <h1>Teknologi tepat, untuk <span style={{color:"#2459d3"}}>setiap kebutuhan.</span></h1>
            <p>Temukan laptop, PC, server, dan aksesoris komputer pilihan dengan kualitas terpercaya serta layanan yang mengutamakan kepuasan pelanggan.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#produk">Jelajahi Produk <ArrowRight size={16}/></a><a className="btn btn-light" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Konsultasi Gratis</a></div>
          </div>
          <img className="hero-art" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85" alt="Laptop dan perangkat kerja" />
        </div>
      </section>

      <section className="container section" id="kategori">
        <div className="section-head"><div><h2>Temukan kebutuhan Anda</h2><p>Pilih kategori produk sesuai kebutuhan komputasi Anda.</p></div></div>
        <div className="categories">{categories.map(({name,desc,icon:Icon})=><a className="category" href="#produk" key={name}><span className="category-icon"><Icon size={23}/></span><span><strong>{name}</strong><small>{desc}</small></span></a>)}</div>
      </section>

      <section className="container section" id="produk" style={{paddingTop:8}}>
        <div className="section-head"><div><span className="eyebrow">KATALOG PILIHAN</span><h2 style={{marginTop:14}}>Produk unggulan</h2><p>Beberapa kategori produk yang tersedia di Pernak Pernik Gadget.</p></div><a className="btn btn-light" href={waLink} target="_blank" rel="noreferrer">Tanya ketersediaan <ArrowRight size={15}/></a></div>
        <div className="products">{products.map((p)=><article className="product" key={p.name}><div className="product-image"><span className="product-tag">{p.tag}</span><img src={p.image} alt={p.name}/></div><div className="product-info"><h3>{p.name}</h3><p>{p.desc}</p><div className="product-bottom"><span className="product-price">{p.price}</span><a href={`${waLink}&item=${encodeURIComponent(p.name)}`} target="_blank" rel="noreferrer">Tanyakan <ArrowRight size={13}/></a></div></div></article>)}</div>
      </section>

      <section className="container" id="tentang">
        <div className="trust">
          <div><h2>Belanja lebih tenang bersama kami.</h2><p>Kami siap membantu menemukan perangkat yang sesuai dengan kebutuhan dan anggaran Anda.</p></div>
          <div className="trust-item"><ShieldCheck size={23}/><strong>Garansi produk</strong><span>Perlindungan sesuai ketentuan produk.</span></div>
          <div className="trust-item"><Truck size={23}/><strong>Pengiriman aman</strong><span>Pesanan dikemas dengan baik.</span></div>
          <div className="trust-item"><BadgeCheck size={23}/><strong>Layanan terpercaya</strong><span>Siap membantu sebelum dan sesudah pembelian.</span></div>
        </div>
      </section>

      <section className="container section" id="kontak">
        <div className="cta"><h2>Butuh rekomendasi perangkat?</h2><p>Ceritakan kebutuhan Anda. Tim Pernak Pernik Gadget siap membantu memilih laptop, PC, atau server yang tepat.</p><a className="btn btn-primary" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat WhatsApp Sekarang</a></div>
      </section>

      <footer><div className="container footer-inner"><span>© {new Date().getFullYear()} Pernak Pernik Gadget. All rights reserved.</span><span>Jual Laptop · PC · Server · Aksesoris</span></div></footer>
    </main>
  );
}
