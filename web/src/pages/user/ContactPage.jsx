import { useState } from "react";
import { contactAPI } from "../../utils/api";
import { Input, Textarea } from "../../components/UI";

export default function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault(); setError(""); setLoading(true);
    try { await contactAPI.send(form); setSent(true); setForm({ name:"", email:"", subject:"", message:"" });
    } catch { setError("Gagal mengirim pesan. Coba lagi nanti.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      {/* Header */}
      <div className="bg-white border-b border-[#eef0f5]">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-3">Hubungi Kami</p>
          <h1 className="font-display text-5xl font-semibold text-[#1a1f2e] mb-3">Ada pertanyaan?</h1>
          <p className="text-[#8892a4] text-sm">Kami senang mendengar dari kamu. Kirim pesan dan kami akan segera merespons.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#1a1f2e] mb-6">Informasi Kontak</h3>
            {[
              { icon: "📍", title: "Alamat Kantor", val: "Jl. Literasi No. 8, Jakarta Pusat" },
              { icon: "📞", title: "Telepon", val: "+62 812-3456-7890" },
              { icon: "✉️", title: "Email", val: "halo@folio.id" },
              { icon: "🕐", title: "Jam Operasional", val: "Sen–Sab, 08.00–17.00 WIB" },
            ].map(info => (
              <div key={info.title} className="flex gap-4 p-4 bg-white rounded-2xl border border-[#eef0f5] hover:border-[#b2d0ca] transition-colors">
                <span className="text-xl">{info.icon}</span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#8892a4] mb-1">{info.title}</p>
                  <p className="text-sm text-[#1a1f2e] font-medium">{info.val}</p>
                </div>
              </div>
            ))}

            {/* Social proof box */}
            <div className="bg-[#1a1f2e] rounded-2xl p-5 mt-6">
              <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-3">Waktu Respons</p>
              <p className="font-display text-2xl text-white font-light mb-1">{"< 24 jam"}</p>
              <p className="text-[#8892a4] text-xs">Kami biasanya merespons dalam 24 jam di hari kerja.</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent && (
              <div className="flex items-center gap-3 bg-[#e8f2f0] border border-[#b2d0ca] rounded-2xl px-5 py-4 mb-6">
                <svg className="w-5 h-5 text-[#4d7c6f] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                </svg>
                <p className="text-sm text-[#4d7c6f] font-medium">Pesan berhasil dikirim! Kami akan segera menghubungi kamu.</p>
              </div>
            )}
            <div className="bg-white rounded-2xl border border-[#eef0f5] shadow-[0_4px_24px_rgba(26,31,46,0.06)] p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Nama" id="name" name="name" placeholder="Nama lengkap" value={form.name} onChange={handleChange} required/>
                  <Input label="Email" id="email" name="email" type="email" placeholder="email@kamu.com" value={form.email} onChange={handleChange} required/>
                </div>
                <Input label="Subjek" id="subject" name="subject" placeholder="Topik pesan" value={form.subject} onChange={handleChange} required/>
                <Textarea label="Pesan" id="message" name="message" placeholder="Tuliskan pesanmu..." value={form.message} onChange={handleChange} rows={5}/>
                {error && <p className="text-xs text-[#d94f4f] bg-red-50 rounded-xl px-4 py-3 border border-red-100">{error}</p>}
                <div className="flex justify-end">
                  <button type="submit" disabled={loading}
                    className="px-7 py-3 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition-colors disabled:opacity-50 active:scale-[0.98]">
                    {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Mengirim...</span> : "Kirim Pesan →"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
