import { useState } from "react";
import { authAPI } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Input } from "../../components/UI";

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await authAPI.login(form);
      login(res.data.user, res.data.token);
      onNavigate(res.data.user.role === "admin" ? "admin" : "home");
    } catch (err) { setError(err.response?.data?.message || "Email atau password salah.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex bg-[#f8f9fc]">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-[45%] bg-[#1a1f2e] flex-col justify-between p-14 relative overflow-hidden">
        {/* Geometric accent shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#4d7c6f]/20 -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#4d7c6f]/10 translate-y-40 -translate-x-40" />
        {/* Grid dots */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        <button onClick={() => onNavigate("home")} className="flex items-center gap-3 z-10">
          <div className="w-9 h-9 bg-[#4d7c6f] rounded-xl flex items-center justify-center">
            <span className="font-display text-white font-semibold text-lg leading-none">F</span>
          </div>
          <span className="font-display text-white font-semibold text-xl">Folio</span>
        </button>

        <div className="z-10">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-5">Platform Buku Digital</p>
          <h2 className="font-display text-5xl font-light text-white leading-[1.1] mb-6">
            Ribuan cerita<br />menunggumu<br /><em className="text-[#6b9e90]">di sini.</em>
          </h2>
          <p className="text-[#8892a4] text-sm leading-relaxed max-w-sm">
            Dari fiksi klasik hingga pengembangan diri terkini — koleksi kami selalu diperbarui untuk pembaca yang selalu ingin tahu.
          </p>

          {/* Stats row */}
          <div className="flex gap-8 mt-10">
            {[["1.200+","Judul"], ["25+","Genre"], ["5rb+","Pembaca"]].map(([v,l]) => (
              <div key={l}>
                <p className="font-display text-2xl text-white font-semibold">{v}</p>
                <p className="text-[#8892a4] text-xs mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[#4a5168] text-xs z-10">© 2025 Folio</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-8 h-8 bg-[#1a1f2e] rounded-lg flex items-center justify-center">
              <span className="font-display text-white font-semibold">F</span>
            </div>
            <span className="font-display font-semibold text-[#1a1f2e] text-lg">Folio</span>
          </button>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-semibold text-[#1a1f2e] mb-2">Masuk ke Folio</h1>
            <p className="text-[#8892a4] text-sm">Halo! Silakan masuk untuk melanjutkan.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label="Email" id="email" name="email" type="email" placeholder="kamu@email.com" value={form.email} onChange={handleChange} required />
            <Input label="Password" id="password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />

            {error && (
              <div className="flex items-center gap-2.5 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-[#d94f4f] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p className="text-xs text-[#d94f4f]">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="mt-1 w-full py-3 bg-[#1a1f2e] text-white rounded-xl font-semibold text-sm hover:bg-[#4d7c6f] transition-colors duration-200 disabled:opacity-50 active:scale-[0.99]">
              {loading
                ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Memproses...</span>
                : "Masuk"}
            </button>
          </form>

          <div className="my-6 h-px bg-[#eef0f5]" />

          <p className="text-center text-sm text-[#8892a4]">
            Belum punya akun?{" "}
            <button onClick={() => onNavigate("register")} className="text-[#4d7c6f] font-semibold hover:underline">Daftar sekarang</button>
          </p>
        </div>
      </div>
    </div>
  );
}
