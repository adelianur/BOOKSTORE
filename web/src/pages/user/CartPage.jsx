import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { orderAPI } from "../../utils/api";
import { Input } from "../../components/UI";

export default function CartPage({ onNavigate }) {
  const { items, removeFromCart, updateQty, clearCart, total } = useCart();
  const { user } = useAuth();
  const [checkout, setCheckout] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = async () => {
    if (!address.trim() || !phone.trim()) return alert("Lengkapi alamat dan nomor telepon!");
    setLoading(true);
    try {
      await orderAPI.create({ id_user: user.id, order_date: new Date().toISOString().slice(0,10), total_price: String(total), status: "pending", address, phone });
      clearCart(); setSuccess(true);
    } catch (err) { alert(err.response?.data?.message || "Checkout gagal.");
    } finally { setLoading(false); }
  };

  if (success) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#f8f9fc] px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-[#e8f2f0] border-2 border-[#4d7c6f] flex items-center justify-center mb-6">
        <svg className="w-9 h-9 text-[#4d7c6f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
        </svg>
      </div>
      <h2 className="font-display text-3xl font-semibold text-[#1a1f2e] mb-3">Pesanan Diterima!</h2>
      <p className="text-[#8892a4] text-sm max-w-xs leading-relaxed mb-8">Pesananmu sedang diproses. Pembayaran COD dilakukan saat buku tiba di lokasimu.</p>
      <button onClick={() => onNavigate("books")}
        className="px-7 py-3 bg-[#4d7c6f] text-white rounded-xl text-sm font-semibold hover:bg-[#6b9e90] transition-colors">
        Lanjut Belanja
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      {/* Header */}
      <div className="bg-white border-b border-[#eef0f5]">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Belanja</p>
          <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Keranjang</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-[#eef0f5] flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-[#c8cdd8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17"/>
              </svg>
            </div>
            <h3 className="font-display text-2xl text-[#1a1f2e] mb-2">Keranjang kosong</h3>
            <p className="text-[#8892a4] text-sm mb-6">Belum ada buku yang ditambahkan</p>
            <button onClick={() => onNavigate("books")}
              className="px-6 py-2.5 bg-[#4d7c6f] text-white rounded-xl text-sm font-semibold hover:bg-[#6b9e90] transition-colors">
              Jelajahi Buku
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-5 gap-8">
            {/* Items */}
            <div className="md:col-span-3 space-y-3">
              {items.map(item => (
                <div key={item.id} className="bg-white rounded-2xl border border-[#eef0f5] p-4 flex gap-4 hover:border-[#b2d0ca] transition-colors">
                  <img src={item.cover_image ? `http://localhost:8000/storage/${item.cover_image}` : "https://placehold.co/60x80/eef0f5/8892a4?text=F"}
                    alt={item.title} className="w-14 h-20 object-cover rounded-xl"
                    onError={e => { e.target.src = "https://placehold.co/60x80/eef0f5/8892a4?text=F"; }}/>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#8892a4] mb-0.5">{item.author}</p>
                    <h3 className="font-display font-semibold text-[#1a1f2e] text-sm leading-snug line-clamp-2 mb-2">{item.title}</h3>
                    <p className="text-[#4d7c6f] font-bold text-sm">Rp{Number(item.price).toLocaleString("id-ID")}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button onClick={() => removeFromCart(item.id)} className="p-1.5 rounded-lg text-[#c8cdd8] hover:text-[#d94f4f] hover:bg-red-50 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                    <div className="flex items-center border border-[#eef0f5] rounded-xl overflow-hidden bg-[#f8f9fc]">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2.5 py-1.5 text-[#8892a4] hover:bg-[#4d7c6f] hover:text-white transition text-sm font-medium">−</button>
                      <span className="text-sm font-bold text-[#1a1f2e] w-7 text-center tabular-nums">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2.5 py-1.5 text-[#8892a4] hover:bg-[#4d7c6f] hover:text-white transition text-sm font-medium">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl border border-[#eef0f5] p-5">
                <h2 className="font-display font-semibold text-[#1a1f2e] text-lg mb-5">Ringkasan</h2>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8892a4]">Subtotal ({items.reduce((s,i)=>s+i.qty,0)} item)</span>
                    <span className="font-semibold text-[#1a1f2e]">Rp{total.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8892a4]">Ongkos kirim</span>
                    <span className="text-[#4d7c6f] font-semibold">Gratis</span>
                  </div>
                </div>
                <div className="h-px bg-[#eef0f5] mb-4" />
                <div className="flex justify-between font-bold text-[#1a1f2e] mb-4">
                  <span className="font-display">Total</span>
                  <span>Rp{total.toLocaleString("id-ID")}</span>
                </div>
                <div className="bg-[#fdf2e7] rounded-xl px-4 py-3 text-xs text-[#b36a20] flex items-center gap-2 mb-4 border border-[#f0c898]">
                  <span>💳</span> Pembayaran COD saat buku tiba
                </div>
                <button onClick={() => setCheckout(true)}
                  className="w-full py-3 bg-[#1a1f2e] text-white rounded-xl font-semibold text-sm hover:bg-[#4d7c6f] transition-colors">
                  Lanjut ke Checkout
                </button>
              </div>

              {checkout && (
                <div className="bg-white rounded-2xl border border-[#eef0f5] p-5 anim-fade-in">
                  <h2 className="font-display font-semibold text-[#1a1f2e] text-lg mb-5">Detail Pengiriman</h2>
                  <div className="space-y-4">
                    <Input label="Nama Penerima" value={user?.name||""} readOnly className="opacity-60 cursor-not-allowed"/>
                    <Input label="No. Telepon" placeholder="08xxxxxxxxxx" value={phone} onChange={e=>setPhone(e.target.value)}/>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">Alamat Lengkap</label>
                      <textarea rows={3} placeholder="Jl. ..." value={address} onChange={e=>setAddress(e.target.value)}
                        className="bg-[#eef0f5] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] focus:bg-white transition-all resize-none"/>
                    </div>
                    <button onClick={handleCheckout} disabled={loading}
                      className="w-full py-3 bg-[#4d7c6f] text-white rounded-xl font-bold text-sm hover:bg-[#6b9e90] transition-colors disabled:opacity-50">
                      {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Memproses...</span> : "Konfirmasi Pesanan"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
