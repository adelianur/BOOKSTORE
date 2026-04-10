import { useState, useEffect } from "react";
import { bookAPI, categoryAPI } from "../../utils/api";
import { Input, Select, Modal, Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

const emptyForm = { title:"", author:"", description:"", price:"", stock:"", id_category:"", cover_image:null };

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    Promise.all([bookAPI.getAll({ search }), categoryAPI.getAll()])
      .then(([b,c]) => { setBooks(b.data.data||b.data); setCategories(c.data.data||c.data); })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [search]);

  const openAdd  = () => { setEditing(null); setForm(emptyForm); setModal(true); };
  const openEdit = b  => {
    setEditing(b);
    setForm({ title:b.title, author:b.author, description:b.description||"", price:b.price, stock:b.stock, id_category:b.id_category, cover_image:null });
    setModal(true);
  };
  const closeModal = () => { setModal(false); setEditing(null); };

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(f => ({ ...f, [name]: files ? files[0] : value }));
  };

  const handleSave = async () => {
    if (!form.title || !form.price || !form.stock) return alert("Lengkapi data wajib");
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => { if (v !== null && v !== "") fd.append(k,v); });
    if (editing) fd.append("_method","PUT");
    try {
      if (editing) await bookAPI.update(editing.id_book, fd);
      else await bookAPI.create(fd);
      load(); closeModal();
    } catch (err) { alert(err.response?.data?.message || "Gagal menyimpan");
    } finally { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!confirm("Hapus buku ini?")) return;
    await bookAPI.delete(id).then(load).catch(() => alert("Gagal menghapus"));
  };

  const catOptions = categories.map(c => ({ value: c.id_category, label: c.category_name }));

  return (
    <div className="p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-2">Manajemen</p>
          <h1 className="font-display text-4xl font-semibold text-[#1a1f2e]">Buku</h1>
          <p className="text-[#8892a4] text-sm mt-1">Kelola katalog buku Folio</p>
        </div>
        <button onClick={openAdd}
          className="px-5 py-2.5 bg-[#4d7c6f] text-white rounded-xl text-sm font-semibold hover:bg-[#6b9e90] transition-colors flex items-center gap-2">
          <span className="text-base leading-none">+</span> Tambah Buku
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c8cdd8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
        </svg>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari buku..."
          className="w-full pl-11 pr-4 py-3 bg-white border border-[#eef0f5] rounded-xl text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] transition-all shadow-sm"/>
      </div>

      {loading ? <Spinner /> : books.length === 0 ? <Empty /> : (
        <div className="bg-white rounded-2xl border border-[#eef0f5] overflow-hidden shadow-sm">
          <Table heads={["Cover","Judul & Penulis","Kategori","Harga","Stok","Aksi"]}>
            {books.map(b => (
              <Tr key={b.id_book}>
                <Td>
                  <img src={b.cover_image ? `http://127.0.0.1:8000/storage/${b.cover_image}` : "https://placehold.co/40x55/eef0f5/8892a4?text=F"}
                    alt={b.title} className="w-10 h-14 object-cover rounded-xl"
                    onError={e => { e.target.src = "https://placehold.co/40x55/eef0f5/8892a4?text=F"; }}/>
                </Td>
                <Td>
                  <p className="font-semibold text-[#1a1f2e] text-sm">{b.title}</p>
                  <p className="text-xs text-[#8892a4] mt-0.5">{b.author}</p>
                </Td>
                <Td><Badge color="slate">{b.category?.category_name || "—"}</Badge></Td>
                <Td className="font-semibold text-[#1a1f2e] text-sm">Rp{Number(b.price).toLocaleString("id-ID")}</Td>
                <Td><Badge color={b.stock > 0 ? "sage" : "red"}>{b.stock}</Badge></Td>
                <Td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(b)} className="text-xs px-3 py-1.5 border border-[#b2d0ca] text-[#4d7c6f] rounded-lg hover:bg-[#e8f2f0] transition font-medium">Edit</button>
                    <button onClick={() => handleDelete(b.id_book)} className="text-xs px-3 py-1.5 border border-red-200 text-[#d94f4f] rounded-lg hover:bg-red-50 transition font-medium">Hapus</button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}

      <Modal open={modal} onClose={closeModal} title={editing ? "Edit Buku" : "Tambah Buku"}>
        <div className="flex flex-col gap-4 max-h-[65vh] overflow-y-auto pr-1">
          <Input label="Judul Buku *" name="title" placeholder="Judul buku" value={form.title} onChange={handleChange}/>
          <Input label="Penulis *" name="author" placeholder="Nama penulis" value={form.author} onChange={handleChange}/>
          <Select label="Kategori" name="id_category" options={catOptions} value={form.id_category} onChange={handleChange}/>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Harga (Rp) *" name="price" type="number" placeholder="50000" value={form.price} onChange={handleChange}/>
            <Input label="Stok *" name="stock" type="number" placeholder="10" value={form.stock} onChange={handleChange}/>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">Deskripsi</label>
            <textarea name="description" rows={3} placeholder="Sinopsis singkat..."
              className="bg-[#eef0f5] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] focus:bg-white transition-all resize-none"
              value={form.description} onChange={handleChange}/>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">Cover Buku</label>
            <input name="cover_image" type="file" accept="image/*" onChange={handleChange}
              className="text-sm text-[#8892a4] file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#e8f2f0] file:text-[#4d7c6f] file:font-medium hover:file:bg-[#b2d0ca] file:cursor-pointer transition"/>
          </div>
          <div className="flex gap-3 justify-end pt-2 border-t border-[#eef0f5]">
            <button onClick={closeModal} className="px-5 py-2.5 border border-[#c8cdd8] rounded-xl text-sm text-[#8892a4] hover:bg-[#eef0f5] transition">Batal</button>
            <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition disabled:opacity-50">
              {saving ? "Menyimpan..." : "Simpan Buku"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
