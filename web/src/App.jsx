import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import AdminLayout from "./pages/admin/AdminLayout";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import HomePage from "./pages/user/HomePage";
import BooksPage from "./pages/user/BooksPage";
import CartPage from "./pages/user/CartPage";
import ContactPage from "./pages/user/ContactPage";

import DashboardPage from "./pages/admin/DashboardPage";
import CategoriesPage from "./pages/admin/CategoriesPage";
import AdminBooksPage from "./pages/admin/AdminBooksPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

function AppInner() {
  const { user, isAdmin } = useAuth();
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState(null);

  const navigate = (p, data = null) => {
    setPage(p); setPageData(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const adminPages = ["admin","dashboard","admin-categories","admin-books","admin-users","admin-orders"];
  if (adminPages.includes(page) && isAdmin) {
    const adminKey = page === "admin" ? "dashboard" : page;
    return (
      <AdminLayout currentPage={adminKey} onNavigate={navigate}>
        {adminKey === "dashboard"        && <DashboardPage />}
        {adminKey === "admin-categories" && <CategoriesPage />}
        {adminKey === "admin-books"      && <AdminBooksPage />}
        {adminKey === "admin-users"      && <AdminUsersPage />}
        {adminKey === "admin-orders"     && <AdminOrdersPage />}
      </AdminLayout>
    );
  }

  if (page === "login")    return <LoginPage onNavigate={navigate} />;
  if (page === "register") return <RegisterPage onNavigate={navigate} />;

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col">
      <Navbar onNavigate={navigate} currentPage={page} />
      <div className="flex-1">
        {page === "home"    && <HomePage onNavigate={navigate} />}
        {page === "books"   && <BooksPage onNavigate={navigate} />}
        {page === "cart"    && <CartPage onNavigate={navigate} />}
        {page === "contact" && <ContactPage />}
        {page === "about"   && <AboutSection onNavigate={navigate} />}
      </div>
    </div>
  );
}

function AboutSection({ onNavigate }) {
  return (
    <div className="bg-[#f8f9fc] min-h-screen">
      <div className="bg-white border-b border-[#eef0f5]">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-3">Tentang Kami</p>
          <h1 className="font-display text-5xl font-semibold text-[#1a1f2e] leading-tight">
            Platform buku<br />untuk semua<br /><em className="text-[#4d7c6f]">kalangan.</em>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-[#8892a4] text-base leading-relaxed max-w-2xl mb-16">
          Folio lahir dari keyakinan bahwa buku adalah hak semua orang. Kami hadir dengan koleksi terkurasi dan sistem yang mudah agar semua orang bisa mengakses bacaan berkualitas.
        </p>

        {/* Timeline */}
        <div className="mb-20">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-8">Perjalanan Kami</p>
          <div className="space-y-0">
            {[
              { year:"2015", title:"Titik Awal", desc:"Folio dimulai sebagai toko kecil dengan 50 judul buku pilihan di Jakarta." },
              { year:"2018", title:"Hadir Digital", desc:"Platform online Folio diluncurkan, menjangkau pembaca di seluruh Indonesia." },
              { year:"2021", title:"1.000+ Judul", desc:"Koleksi tumbuh menjadi lebih dari 1.000 judul lintas genre dan penulis." },
              { year:"2025", title:"Hari Ini", desc:"Melayani 5.000+ pembaca setia dengan pengiriman ke seluruh nusantara." },
            ].map((item, idx, arr) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#1a1f2e] border-2 border-[#4d7c6f] flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#4d7c6f]">{item.year}</span>
                  </div>
                  {idx < arr.length - 1 && <div className="flex-1 w-px bg-[#eef0f5] mt-1 min-h-[48px]"/>}
                </div>
                <div className="pb-10 pt-2">
                  <h3 className="font-display font-semibold text-[#1a1f2e] text-xl mb-2">{item.title}</h3>
                  <p className="text-[#8892a4] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-14">
          <p className="text-[#4d7c6f] text-xs font-semibold uppercase tracking-widest mb-8">Nilai Kami</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon:"💡", title:"Inovatif", desc:"Terus berkembang menghadirkan pengalaman membaca yang lebih baik" },
              { icon:"🤝", title:"Terpercaya", desc:"Membangun kepercayaan satu buku dalam satu waktu" },
              { icon:"🌱", title:"Berkelanjutan", desc:"Mendukung penulis lokal dan ekosistem literasi Indonesia" },
            ].map(v => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-[#eef0f5] hover:border-[#b2d0ca] transition-colors card-hover">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-display font-semibold text-[#1a1f2e] text-lg mb-2">{v.title}</h3>
                <p className="text-[#8892a4] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={() => onNavigate("contact")}
            className="px-8 py-3.5 bg-[#4d7c6f] text-white rounded-xl font-semibold text-sm hover:bg-[#6b9e90] transition-colors">
            Hubungi Kami →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </AuthProvider>
  );
}
