import { useState, useEffect } from "react";
import { bookAPI } from "../../utils/api";
import BookCard from "../../components/BookCard";
import { Spinner } from "../../components/UI";

export default function HomePage({ onNavigate }) {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    bookAPI.getAll({ limit: 4 }).then(res => setFeatured(res.data.data || res.data)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  return (
    <div className="bg-[#f8f9fc]">

      {/* ── Hero — asymmetric two-column ── */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div className="anim-slide-up">
            <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full bg-[#e8f2f0] border border-[#b2d0ca]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4d7c6f]" />
              <span className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-wider">Toko Buku Online</span>
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-[#1a1f2e] leading-[1.05] mb-6">
              Buku untuk<br />setiap <em className="text-[#4d7c6f] not-italic">pikiran</em><br />yang ingin tahu.
            </h1>
            <p className="text-[#8892a4] text-base leading-relaxed mb-10 max-w-md">
              Jelajahi lebih dari 1.200 judul pilihan — dari fiksi sastra hingga panduan praktis. Temukan buku yang tepat untukmu hari ini.
            </p>
            <div className="flex gap-3 flex-wrap">
              <button onClick={() => onNavigate("books")}
                className="px-7 py-3.5 bg-[#1a1f2e] text-white rounded-xl font-semibold text-sm hover:bg-[#4d7c6f] transition-colors duration-200 active:scale-95 shadow-md shadow-[#1a1f2e]/20">
                Jelajahi Katalog
              </button>
              <button onClick={() => onNavigate("about")}
                className="px-7 py-3.5 border border-[#c8cdd8] text-[#2d3348] rounded-xl font-medium text-sm hover:border-[#4d7c6f] hover:text-[#4d7c6f] hover:bg-[#e8f2f0] transition-all duration-200 active:scale-95">
                Tentang Folio
              </button>
            </div>
          </div>

          {/* Right — decorative bento grid */}
          <div className="hidden lg:grid grid-cols-3 grid-rows-3 gap-3 h-[440px]">
            <div className="col-span-2 row-span-2 rounded-2xl bg-[#1a1f2e] relative overflow-hidden flex items-end p-6">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-[#4d7c6f]/30" />
              <div className="relative z-10">
                <p className="font-display text-4xl font-light text-white mb-1">1.200<span className="text-[#4d7c6f]">+</span></p>
                <p className="text-[#8892a4] text-xs uppercase tracking-widest">Koleksi Judul</p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#e8f2f0] border border-[#b2d0ca] flex flex-col items-center justify-center gap-2">
              <svg className="w-7 h-7 text-[#4d7c6f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              <p className="text-[#4d7c6f] text-xs font-semibold">25+ Genre</p>
            </div>
            <div className="rounded-2xl bg-[#fdf2e7] border border-[#f0c898] flex flex-col items-center justify-center gap-2">
              <p className="font-display text-2xl font-semibold text-[#b36a20]">COD</p>
              <p className="text-[#b36a20] text-xs font-medium">Bayar di Tempat</p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white border border-[#eef0f5] flex items-center gap-4 px-5">
              <div className="w-10 h-10 rounded-xl bg-[#e8f2f0] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#4d7c6f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <p className="font-semibold text-[#1a1f2e] text-sm">5.000+ Pembaca</p>
                <p className="text-xs text-[#8892a4]">Bergabung hari ini</p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#1a1f2e] flex items-center justify-center">
              <div className="text-center">
                <p className="font-display text-lg font-light text-white">⭐</p>
                <p className="text-[#8892a4] text-[10px] mt-1">Terpercaya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="py-16 bg-white border-t border-[#eef0f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Pilihan Editor</p>
              <h2 className="font-display text-4xl font-semibold text-[#1a1f2e]">Buku Terpilih</h2>
            </div>
            <button onClick={() => onNavigate("books")}
              className="flex items-center gap-1.5 text-sm text-[#8892a4] hover:text-[#4d7c6f] transition font-medium">
              Lihat Semua
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
          {loading ? <Spinner /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 stagger">
              {featured.map(book => (
                <div key={book.id} className="anim-slide-up opacity-0" style={{ animationFillMode:'forwards' }}>
                  <BookCard book={book} onNavigate={onNavigate} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Why Folio ── */}
      <section className="py-20 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-4">Mengapa Folio?</p>
              <h2 className="font-display text-4xl font-semibold text-[#1a1f2e] mb-6 leading-tight">Pengalaman belanja<br />buku yang <em className="text-[#4d7c6f]">berbeda.</em></h2>
              <p className="text-[#8892a4] text-sm leading-relaxed mb-5">
                Folio hadir dengan kurasi koleksi terbaik dari berbagai penerbit. Kami memastikan setiap buku yang tersedia adalah pilihan berkualitas yang layak untuk dibaca.
              </p>
              <p className="text-[#8892a4] text-sm leading-relaxed mb-8">
                Dengan sistem COD yang mudah dan pengiriman ke seluruh Indonesia, membaca kini lebih mudah dari sebelumnya.
              </p>
              <button onClick={() => onNavigate("contact")}
                className="px-6 py-3 bg-[#4d7c6f] text-white rounded-xl text-sm font-semibold hover:bg-[#6b9e90] transition-colors">
                Hubungi Kami →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "📚", title: "Koleksi Kurasi", desc: "Setiap judul dipilih oleh tim editor berpengalaman" },
                { icon: "🚚", title: "COD & Aman", desc: "Bayar setelah buku tiba di tanganmu" },
                { icon: "⭐", title: "5.000+ Pembaca", desc: "Komunitas pembaca aktif di seluruh Indonesia" },
                { icon: "💬", title: "Dukungan Penuh", desc: "Tim siap membantu 6 hari dalam seminggu" },
              ].map(f => (
                <div key={f.title} className="bg-white rounded-2xl p-5 border border-[#eef0f5] hover:border-[#b2d0ca] transition-colors card-hover">
                  <div className="text-2xl mb-3">{f.icon}</div>
                  <h3 className="font-semibold text-[#1a1f2e] text-sm mb-1.5">{f.title}</h3>
                  <p className="text-[#8892a4] text-xs leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-[#1a1f2e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#4d7c6f]/15 translate-x-48 -translate-y-24" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-4">Mulai Sekarang</p>
          <h2 className="font-display text-4xl font-light text-white mb-5 leading-tight">
            Daftar gratis dan mulai<br /><em className="text-[#6b9e90]">perjalanan literasimu.</em>
          </h2>
          <p className="text-[#8892a4] text-sm mb-8 leading-relaxed">
            Bergabung dengan ribuan pembaca yang telah menemukan buku favorit mereka di Folio.
          </p>
          <button onClick={() => onNavigate("register")}
            className="px-8 py-3.5 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition-colors duration-200 active:scale-95 shadow-lg shadow-[#4d7c6f]/30">
            Daftar — Gratis Selamanya
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0f1320] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#4d7c6f] rounded-lg flex items-center justify-center">
              <span className="font-display text-white font-semibold">F</span>
            </div>
            <span className="font-display text-white font-semibold text-lg">Folio</span>
          </div>
          <p className="text-[#4a5168] text-xs">© 2025 Folio. Platform buku online terpercaya.</p>
          <div className="flex gap-5">
            {[["Beranda","home"],["Katalog","books"],["Tentang","about"],["Kontak","contact"]].map(([l,p]) => (
              <button key={p} onClick={() => onNavigate(p)} className="text-[#4a5168] text-xs hover:text-[#4d7c6f] transition">{l}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
