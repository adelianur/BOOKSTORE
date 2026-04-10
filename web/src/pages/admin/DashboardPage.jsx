import { useState, useEffect } from "react";
import { bookAPI, userAPI, orderAPI, categoryAPI } from "../../utils/api";
import { Spinner } from "../../components/UI";

function StatCard({ label, value, icon, accent }) {
  return (
    <div className={`rounded-2xl p-6 border relative overflow-hidden ${accent}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/60 flex items-center justify-center text-xl">{icon}</div>
      </div>
      <p className="font-display text-4xl font-semibold text-current mb-1">{value ?? "—"}</p>
      <p className="text-xs font-semibold uppercase tracking-widest opacity-70">{label}</p>
    </div>
  );
}

const statusStyle = {
  pending:    "bg-[#fdf2e7] text-[#b36a20] border border-[#f0c898]",
  processing: "bg-sky-50 text-sky-700 border border-sky-200",
  completed:  "bg-[#e8f2f0] text-[#4d7c6f] border border-[#b2d0ca]",
  cancelled:  "bg-red-50 text-red-600 border border-red-200",
};

export default function DashboardPage() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    Promise.all([bookAPI.getAll(), userAPI.getAll(), orderAPI.getAll(), categoryAPI.getAll()])
      .then(([books, users, orders, cats]) => {
        const bd = books.data.data ?? books.data ?? [];
        const ud = users.data.data ?? users.data ?? [];
        const od = orders.data.data ?? orders.data ?? [];
        const cd = cats.data.data ?? cats.data ?? [];
        setStats({ books: bd.length, users: ud.length, orders: od.length, categories: cd.length });
        setRecentOrders(od.slice(0, 5));
      }).catch(console.log).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8"><Spinner /></div>;

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Ringkasan</p>
        <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Dashboard</h1>
        <p className="text-[#8892a4] text-sm mt-1">Selamat datang kembali 👋</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Buku"   value={stats.books}      icon="📚" accent="bg-[#1a1f2e] text-white border-[#2d3348]"/>
        <StatCard label="Pengguna"     value={stats.users}      icon="👤" accent="bg-[#e8f2f0] text-[#4d7c6f] border-[#b2d0ca]"/>
        <StatCard label="Pesanan"      value={stats.orders}     icon="📦" accent="bg-sky-50 text-sky-700 border-sky-200"/>
        <StatCard label="Kategori"     value={stats.categories} icon="🏷️" accent="bg-[#fdf2e7] text-[#b36a20] border-[#f0c898]"/>
      </div>

      <div className="bg-white rounded-2xl border border-[#eef0f5] overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[#eef0f5] flex items-center justify-between">
          <h2 className="font-display font-semibold text-[#1a1f2e] text-lg">Pesanan Terbaru</h2>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">5 Terkini</span>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-[#8892a4] px-6 py-10 text-center">Belum ada pesanan</p>
        ) : (
          <div className="divide-y divide-[#eef0f5]">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between px-6 py-4 hover:bg-[#f8f9fc] transition-colors">
                <div>
                  <p className="text-sm font-semibold text-[#1a1f2e]">#{order.id} — {order.user?.name}</p>
                  <p className="text-xs text-[#8892a4] mt-0.5">{order.created_at?.slice(0,10)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-bold text-[#1a1f2e]">Rp{Number(order.total_price).toLocaleString("id-ID")}</p>
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusStyle[order.status] ?? statusStyle.pending}`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
