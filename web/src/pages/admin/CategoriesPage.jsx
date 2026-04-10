import { useState, useEffect } from "react";
import { categoryAPI } from "../../utils/api";
import { Input, Modal, Table, Tr, Td, Spinner, Empty } from "../../components/UI";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ category_name: "" });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    categoryAPI.getAll().then(res => {
      console.log("Response category:", res.data);
      setCategories(Array.isArray(res.data.data) ? res.data.data : []);
    }).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm({ category_name:"" }); setModal(true); };
  const openEdit = cat => { setEditing(cat); setForm({ category_name: cat.category_name }); setModal(true); };
  const closeModal = () => { setModal(false); setEditing(null); };

  const handleSave = async () => {
    if (!form.category_name.trim()) return alert("Nama kategori wajib diisi");
    setSaving(true);
    try {
      if (editing) await categoryAPI.update(editing.id_category, form);
      else await categoryAPI.create(form);
      load(); closeModal();
    } catch (err) { alert(err.response?.data?.message || "Gagal menyimpan");
    } finally { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!confirm("Hapus kategori ini?")) return;
    try { await categoryAPI.delete(id); load(); }
    catch { alert("Gagal menghapus. Mungkin masih ada buku di kategori ini."); }
  };

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Manajemen</p>
          <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Kategori</h1>
          <p className="text-[#8892a4] text-sm mt-1">Kelola kategori buku</p>
        </div>
        <button onClick={openAdd}
          className="px-5 py-2.5 bg-[#4d7c6f] text-white rounded-xl text-sm font-semibold hover:bg-[#6b9e90] transition-colors flex items-center gap-2">
          <span className="text-base leading-none">+</span> Tambah
        </button>
      </div>

      {loading ? <Spinner /> : categories.length === 0 ? <Empty /> : (
        <div className="bg-white rounded-2xl border border-[#eef0f5] overflow-hidden shadow-sm">
          <Table heads={["No", "Nama Kategori", "Aksi"]}>
            {categories.map((cat, i) => (
              <Tr key={cat.id_category}>
                <Td className="text-[#c8cdd8] w-12 font-display">{i + 1}</Td>
                <Td><span className="font-semibold text-[#1a1f2e]">{cat.category_name}</span></Td>
                <Td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(cat)} className="text-xs px-3 py-1.5 border border-[#b2d0ca] text-[#4d7c6f] rounded-lg hover:bg-[#e8f2f0] transition font-medium">Edit</button>
                    <button onClick={() => handleDelete(cat.id_category)} className="text-xs px-3 py-1.5 border border-red-200 text-[#d94f4f] rounded-lg hover:bg-red-50 transition font-medium">Hapus</button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}

      <Modal open={modal} onClose={closeModal} title={editing ? "Edit Kategori" : "Tambah Kategori"}>
        <div className="flex flex-col gap-5">
          <Input label="Nama Kategori" placeholder="cth: Fiksi, Sains..." value={form.category_name} onChange={e => setForm({ ...form, category_name: e.target.value })}/>
          <div className="flex gap-3 justify-end pt-1">
            <button onClick={closeModal} className="px-5 py-2.5 border border-[#c8cdd8] rounded-xl text-sm text-[#8892a4] hover:bg-[#eef0f5] transition">Batal</button>
            <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition disabled:opacity-50">
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
