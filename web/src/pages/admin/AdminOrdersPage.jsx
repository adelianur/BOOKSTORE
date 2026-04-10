import { useState, useEffect } from "react";
import { orderAPI } from "../../utils/api";
import { Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

const statusColor = { pending:"amber", processing:"blue", completed:"sage", cancelled:"red" };

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const load = () => {
    setLoading(true);
    orderAPI.getAll().then(res => setOrders(res.data.data)).catch(()=>{}).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    setUpdating(id);
    try { await orderAPI.updateStatus(id, status); load(); }
    catch { alert("Gagal update status"); }
    finally { setUpdating(null); }
  };

  const statusOptions = ["pending","processing","completed","cancelled"];

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Manajemen</p>
        <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Pesanan</h1>
        <p className="text-[#8892a4] text-sm mt-1">Monitor dan kelola semua pesanan</p>
      </div>

      {loading ? <Spinner /> : orders.length === 0 ? <Empty message="Belum ada pesanan"/> : (
        <div className="bg-white rounded-2xl border border-[#eef0f5] overflow-hidden shadow-sm">
          <Table heads={["ID","Customer","Alamat","Total","Metode","Status","Tanggal","Ubah Status"]}>
            {orders.map(o => (
              <Tr key={o.id}>
                <Td className="text-[#c8cdd8] font-semibold">#{o.id}</Td>
                <Td>
                  <p className="font-semibold text-[#1a1f2e] text-sm">{o.user?.name}</p>
                  <p className="text-xs text-[#8892a4] mt-0.5">{o.phone}</p>
                </Td>
                <Td className="text-xs text-[#8892a4] max-w-[140px] truncate">{o.address}</Td>
                <Td className="font-bold text-sm text-[#1a1f2e]">Rp{Number(o.total_price).toLocaleString("id-ID")}</Td>
                <Td><Badge color="slate">{o.payment_method}</Badge></Td>
                <Td><Badge color={statusColor[o.status]||"slate"}>{o.status}</Badge></Td>
                <Td className="text-xs text-[#8892a4]">{o.created_at?.slice(0,10)}</Td>
                <Td>
                  <select
                    value={o.status}
                    disabled={updating === o.id}
                    onChange={e => handleStatus(o.id, e.target.value)}
                    className="text-xs bg-[#eef0f5] border border-transparent rounded-lg px-2.5 py-1.5 text-[#1a1f2e] focus:outline-none focus:border-[#4d7c6f] transition disabled:opacity-50 cursor-pointer appearance-none">
                    {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}
    </div>
  );
}
