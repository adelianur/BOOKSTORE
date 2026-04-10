import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const PH = "https://placehold.co/200x280/eef0f5/8892a4?text=Folio";

export default function BookCard({ book, onNavigate }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!user) { onNavigate("login"); return; }
    addToCart(book);
  };

  return (
    <div
      onClick={() => onNavigate("book-detail", book)}
      className="group bg-white rounded-2xl border border-[#eef0f5] overflow-hidden cursor-pointer card-hover shadow-[0_1px_8px_rgba(26,31,46,0.05)]"
    >
      {/* Cover */}
      <div className="relative aspect-[3/4] bg-[#f8f9fc] overflow-hidden">
        <img
          src={book.cover_image ? `http://localhost:8000/storage/${book.cover_image}` : PH}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          onError={e => { e.target.src = PH; }}
        />
        {book.stock === 0 && (
          <div className="absolute inset-0 bg-[#1a1f2e]/60 flex items-center justify-center backdrop-blur-[1px]">
            <span className="text-xs font-semibold text-white tracking-widest uppercase px-3 py-1 border border-white/40 rounded-full">Habis</span>
          </div>
        )}
        {book.category?.name && (
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-[#4d7c6f] border border-[#b2d0ca] backdrop-blur-sm uppercase tracking-wide">
              {book.category.name}
            </span>
          </div>
        )}
        {/* Quick add on hover */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3">
          <button onClick={handleAdd} disabled={book.stock === 0}
            className="w-full py-2 bg-[#1a1f2e] text-white text-xs font-semibold rounded-xl hover:bg-[#4d7c6f] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            + Tambah ke Keranjang
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-[#8892a4] font-medium mb-1">{book.author}</p>
        <h3 className="font-display font-semibold text-[#1a1f2e] text-sm leading-snug line-clamp-2 mb-3">{book.title}</h3>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#1a1f2e] text-sm">Rp{Number(book.price).toLocaleString("id-ID")}</span>
          {book.stock > 0
            ? <span className="text-[10px] text-[#4d7c6f] font-semibold uppercase tracking-wide bg-[#e8f2f0] px-2 py-0.5 rounded-full">Tersedia</span>
            : <span className="text-[10px] text-[#d94f4f] font-semibold uppercase tracking-wide bg-red-50 px-2 py-0.5 rounded-full">Habis</span>
          }
        </div>
      </div>
    </div>
  );
}
