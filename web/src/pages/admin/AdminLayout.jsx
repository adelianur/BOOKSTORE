import { useAuth } from "../../context/AuthContext";
import { authAPI } from "../../utils/api";

const menuItems = [
  { key:"dashboard",        label:"Dashboard",
    icon:<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z"/></svg>},
  { key:"admin-categories", label:"Kategori",
    icon:<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>},
  { key:"admin-books",      label:"Buku",
    icon:<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>},
  { key:"admin-users",      label:"Pengguna",
    icon:<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>},
  { key:"admin-orders",     label:"Pesanan",
    icon:<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>},
];

export default function AdminLayout({ children, currentPage, onNavigate }) {
  const { user, logout } = useAuth();
  const handleLogout = async () => {
    try { await authAPI.logout(); } catch (_) {}
    logout(); onNavigate("home");
  };

  return (
    <div className="min-h-screen flex bg-[#f8f9fc]">
      {/* Sidebar */}
      <aside className="w-[220px] bg-white border-r border-[#eef0f5] flex flex-col shrink-0 shadow-sm">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-[#eef0f5]">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-[#1a1f2e] rounded-lg flex items-center justify-center group-hover:bg-[#4d7c6f] transition-colors">
              <span className="font-display text-white font-semibold">F</span>
            </div>
            <span className="font-display text-[#1a1f2e] font-semibold">Folio</span>
          </button>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#4d7c6f] mt-1.5 ml-[42px]">Admin</p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {menuItems.map(m => (
            <button key={m.key} onClick={() => onNavigate(m.key)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                currentPage === m.key
                  ? "bg-[#e8f2f0] text-[#4d7c6f]"
                  : "text-[#8892a4] hover:bg-[#f8f9fc] hover:text-[#1a1f2e]"
              }`}>
              {m.icon}
              {m.label}
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="px-4 py-4 border-t border-[#eef0f5]">
          <div className="flex items-center gap-3 mb-3 px-1">
            <div className="w-8 h-8 rounded-full bg-[#e8f2f0] border border-[#b2d0ca] flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-[#4d7c6f]">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div className="min-w-0">
              <p className="text-[#1a1f2e] text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-[#8892a4] text-[10px]">Administrator</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full text-xs text-[#8892a4] hover:text-[#d94f4f] transition flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-red-50">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Keluar
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
