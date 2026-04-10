import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { authAPI } from "../utils/api";

export default function Navbar({ onNavigate, currentPage }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try { await authAPI.logout(); } catch (_) {}
    logout(); onNavigate("home");
  };

  const navLinks = [
    { label: "Beranda", page: "home" },
    { label: "Katalog", page: "books" },
    { label: "Tentang", page: "about" },
    { label: "Kontak", page: "contact" },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#eef0f5]">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo — F brand mark */}
        <button onClick={() => onNavigate("home")} className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-[#1a1f2e] rounded-lg flex items-center justify-center group-hover:bg-[#4d7c6f] transition-colors duration-200">
            <span className="font-display text-white font-semibold text-base leading-none">F</span>
          </div>
          <span className="font-display font-semibold text-[#1a1f2e] text-lg tracking-tight">Folio</span>
        </button>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <button key={l.page} onClick={() => onNavigate(l.page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === l.page
                  ? "bg-[#eef0f5] text-[#1a1f2e]"
                  : "text-[#8892a4] hover:text-[#1a1f2e] hover:bg-[#f8f9fc]"
              }`}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {user && (
            <button onClick={() => onNavigate("cart")}
              className="relative p-2 rounded-lg text-[#8892a4] hover:text-[#1a1f2e] hover:bg-[#eef0f5] transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#4d7c6f] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#f8f9fc] rounded-lg border border-[#eef0f5]">
                <div className="w-5 h-5 rounded-full bg-[#4d7c6f] flex items-center justify-center">
                  <span className="text-white text-[9px] font-bold">{user.name?.[0]?.toUpperCase()}</span>
                </div>
                <span className="text-xs font-medium text-[#2d3348]">{user.name}</span>
              </div>
              {user.role === "admin" && (
                <button onClick={() => onNavigate("admin")}
                  className="text-xs px-3 py-1.5 bg-[#1a1f2e] text-white rounded-lg font-medium hover:bg-[#2d3348] transition">
                  Admin
                </button>
              )}
              <button onClick={handleLogout}
                className="text-xs px-3 py-1.5 border border-[#c8cdd8] rounded-lg text-[#8892a4] hover:bg-[#eef0f5] hover:text-[#1a1f2e] transition">
                Keluar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => onNavigate("login")}
                className="text-sm text-[#8892a4] hover:text-[#1a1f2e] transition px-3 py-1.5">
                Masuk
              </button>
              <button onClick={() => onNavigate("register")}
                className="text-sm px-4 py-1.5 bg-[#4d7c6f] text-white rounded-lg hover:bg-[#6b9e90] transition font-medium">
                Daftar
              </button>
            </div>
          )}

          <button className="md:hidden p-2 rounded-lg hover:bg-[#eef0f5] transition" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-5 h-5 text-[#8892a4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#eef0f5] bg-white px-6 py-4 flex flex-col gap-1">
          {navLinks.map(l => (
            <button key={l.page} onClick={() => { onNavigate(l.page); setMenuOpen(false); }}
              className={`text-left text-sm py-2.5 px-4 rounded-xl font-medium transition-colors ${
                currentPage === l.page ? "bg-[#e8f2f0] text-[#4d7c6f]" : "text-[#8892a4] hover:text-[#1a1f2e] hover:bg-[#f8f9fc]"
              }`}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
