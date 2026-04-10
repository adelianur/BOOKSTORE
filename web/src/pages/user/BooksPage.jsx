import { useState, useEffect } from "react";
import { bookAPI, categoryAPI } from "../../utils/api";
import BookCard from "../../components/BookCard";
import { Spinner, Empty } from "../../components/UI";

export default function BooksPage({ onNavigate }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => { const t = setTimeout(() => setDebounced(search), 400); return () => clearTimeout(t); }, [search]);
  useEffect(() => { categoryAPI.getAll().then(res => setCategories(res.data.data)).catch(()=>{}); }, []);
  useEffect(() => {
    setLoading(true);
    bookAPI.getAll({ search: debounced, id_category: selectedCat || undefined })
      .then(res => setBooks(res.data.data || res.data)).catch(()=>{}).finally(() => setLoading(false));
  }, [debounced, selectedCat]);

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      {/* Page header bar */}
      <div className="bg-white border-b border-[#eef0f5]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Folio</p>
          <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Katalog Buku</h1>
          <p className="text-[#8892a4] text-sm mt-2">Temukan buku dari koleksi pilihan kami</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Search + filter row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c8cdd8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
            </svg>
            <input type="text" placeholder="Cari judul atau penulis..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#eef0f5] rounded-xl text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] transition-all shadow-sm"/>
          </div>
          <select value={selectedCat} onChange={e => setSelectedCat(e.target.value)}
            className="bg-white border border-[#eef0f5] rounded-xl px-4 py-3 text-sm text-[#2d3348] focus:outline-none focus:border-[#4d7c6f] transition-all cursor-pointer min-w-48 shadow-sm appearance-none">
            <option value="">Semua Kategori</option>
            {categories.map(c => <option key={c.id_category} value={c.id_category}>{c.category_name}</option>)}
          </select>
        </div>

        {/* Category chips */}
        {categories.length > 0 && (
          <div className="flex gap-2 mb-8 flex-wrap">
            <button onClick={() => setSelectedCat("")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${!selectedCat ? "bg-[#1a1f2e] text-white" : "bg-white border border-[#eef0f5] text-[#8892a4] hover:border-[#4d7c6f] hover:text-[#4d7c6f]"}`}>
              Semua
            </button>
            {categories.slice(0,8).map(c => (
              <button key={c.id_category} onClick={() => setSelectedCat(c.id_category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedCat === String(c.id_category) ? "bg-[#4d7c6f] text-white" : "bg-white border border-[#eef0f5] text-[#8892a4] hover:border-[#4d7c6f] hover:text-[#4d7c6f]"}`}>
                {c.category_name}
              </button>
            ))}
          </div>
        )}

        {loading ? <Spinner /> : books.length === 0 ? <Empty message="Buku tidak ditemukan" /> : (
          <>
            <p className="text-xs text-[#8892a4] mb-6 font-medium">{books.length} buku ditemukan</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {books.map(book => <BookCard key={book.id} book={book} onNavigate={onNavigate} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
