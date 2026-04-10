import { useState } from "react";
import { authAPI } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Input } from "../../components/UI";

export default function RegisterPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ name:"", email:"", password:"", password_confirmation:"" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault(); setErrors({});
    if (form.password !== form.password_confirmation) { setErrors({ password_confirmation: "Password tidak cocok." }); return; }
    setLoading(true);
    try {
      const res = await authAPI.register(form);
      login(res.data.user, res.data.token); onNavigate("home");
    } catch (err) { setErrors(err.response?.data?.errors || { general: "Registrasi gagal." });
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-[460px]">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 mb-6 group">
            <div className="w-10 h-10 bg-[#1a1f2e] rounded-xl flex items-center justify-center group-hover:bg-[#4d7c6f] transition-colors">
              <span className="font-display text-white font-semibold text-lg">F</span>
            </div>
            <span className="font-display font-semibold text-[#1a1f2e] text-xl">Folio</span>
          </button>
          <h1 className="font-display text-3xl font-semibold text-[#1a1f2e] mb-1.5">Buat akun baru</h1>
          <p className="text-[#8892a4] text-sm">Bergabung dengan komunitas pembaca Folio</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#eef0f5] shadow-[0_4px_24px_rgba(26,31,46,0.08)] p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label="Nama Lengkap" id="name" name="name" placeholder="Nama lengkapmu" value={form.name} onChange={handleChange} required error={errors.name?.[0]}/>
            <Input label="Email" id="email" name="email" type="email" placeholder="kamu@email.com" value={form.email} onChange={handleChange} required error={errors.email?.[0]}/>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Password" id="password" name="password" type="password" placeholder="Min. 8 karakter" value={form.password} onChange={handleChange} required error={errors.password?.[0]}/>
              <Input label="Konfirmasi" id="password_confirmation" name="password_confirmation" type="password" placeholder="Ulangi" value={form.password_confirmation} onChange={handleChange} required error={errors.password_confirmation}/>
            </div>
            {errors.general && (
              <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                <p className="text-xs text-[#d94f4f]">{errors.general}</p>
              </div>
            )}
            <button type="submit" disabled={loading}
              className="mt-2 w-full py-3 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition-colors disabled:opacity-50 active:scale-[0.99]">
              {loading
                ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Mendaftar...</span>
                : "Buat Akun"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-[#8892a4] mt-5">
          Sudah punya akun?{" "}
          <button onClick={() => onNavigate("login")} className="text-[#4d7c6f] font-semibold hover:underline">Masuk di sini</button>
        </p>
      </div>
    </div>
  );
}
