import { useState, useEffect } from "react";
import { userAPI } from "../../utils/api";
import { Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { userAPI.getAll().then(res => setUsers(res.data.data)).catch(()=>{}).finally(() => setLoading(false)); }, []);

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Manajemen</p>
        <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Pengguna</h1>
        <p className="text-[#8892a4] text-sm mt-1">Daftar semua pengguna terdaftar</p>
      </div>
      {loading ? <Spinner /> : users.length === 0 ? <Empty /> : (
        <div className="bg-white rounded-2xl border border-[#eef0f5] overflow-hidden shadow-sm">
          <Table heads={["No","Nama","Email","Role","Bergabung"]}>
            {users.map((u, i) => (
              <Tr key={u.id}>
                <Td className="text-[#c8cdd8] w-12">{i + 1}</Td>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#e8f2f0] border border-[#b2d0ca] flex items-center justify-center text-xs font-bold text-[#4d7c6f] shrink-0">{u.name?.charAt(0).toUpperCase()}</div>
                    <span className="font-semibold text-[#1a1f2e] text-sm">{u.name}</span>
                  </div>
                </Td>
                <Td className="text-[#8892a4] text-sm">{u.email}</Td>
                <Td><Badge color={u.role === "admin" ? "sage" : "slate"}>{u.role}</Badge></Td>
                <Td className="text-[#8892a4] text-sm">{u.created_at?.slice(0,10)}</Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}
    </div>
  );
}
