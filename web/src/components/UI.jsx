// ─── Button ──────────────────────────────────────────
export function Button({ children, onClick, type="button", variant="primary", className="", disabled=false }) {
  const base = "inline-flex items-center justify-center font-sans font-medium text-sm transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none";
  const v = {
    primary:   "px-5 py-2.5 rounded-lg bg-[#1a1f2e] text-white hover:bg-[#2d3348] active:scale-[0.98] shadow-sm",
    sage:      "px-5 py-2.5 rounded-lg bg-[#4d7c6f] text-white hover:bg-[#6b9e90] active:scale-[0.98] shadow-sm",
    secondary: "px-5 py-2.5 rounded-lg bg-[#eef0f5] text-[#2d3348] hover:bg-[#e2e5ed] active:scale-[0.98]",
    danger:    "px-5 py-2.5 rounded-lg bg-[#d94f4f] text-white hover:bg-red-600 active:scale-[0.98]",
    outline:   "px-5 py-2.5 rounded-lg border border-[#c8cdd8] text-[#2d3348] hover:bg-[#eef0f5] hover:border-[#4d7c6f] active:scale-[0.98]",
    ghost:     "px-4 py-2 rounded-lg text-[#8892a4] hover:bg-[#eef0f5] hover:text-[#1a1f2e] active:scale-[0.98]",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`${base} ${v[variant]??v.primary} ${className}`}>
      {children}
    </button>
  );
}

// ─── Input ───────────────────────────────────────────
export function Input({ label, id, error, className="", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">{label}</label>}
      <input id={id}
        className={`bg-[#eef0f5] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] focus:bg-white transition-all duration-150 ${error?"border-[#d94f4f] bg-red-50/40":""} ${className}`}
        {...props} />
      {error && <p className="text-xs text-[#d94f4f] mt-0.5">{error}</p>}
    </div>
  );
}

// ─── Card ────────────────────────────────────────────
export function Card({ children, className="" }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#eef0f5] shadow-[0_2px_16px_rgba(26,31,46,0.06)] ${className}`}>
      {children}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────
export function Badge({ children, color="slate" }) {
  const c = {
    slate:  "bg-[#eef0f5] text-[#4a5168] border border-[#c8cdd8]",
    sage:   "bg-[#e8f2f0] text-[#4d7c6f] border border-[#b2d0ca]",
    green:  "bg-emerald-50 text-emerald-700 border border-emerald-200",
    red:    "bg-red-50 text-red-600 border border-red-200",
    amber:  "bg-[#fdf2e7] text-[#b36a20] border border-[#f0c898]",
    blue:   "bg-sky-50 text-sky-700 border border-sky-200",
    purple: "bg-violet-50 text-violet-700 border border-violet-200",
    gold:   "bg-[#fdf2e7] text-[#b36a20] border border-[#f0c898]",
    stone:  "bg-[#eef0f5] text-[#4a5168] border border-[#c8cdd8]",
  };
  return <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${c[color]??c.slate}`}>{children}</span>;
}

// ─── Modal ───────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#1a1f2e]/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg anim-fade-in border border-[#eef0f5] overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#eef0f5]">
          <h2 className="font-display font-semibold text-[#1a1f2e] text-lg">{title}</h2>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-[#eef0f5] hover:bg-[#e2e5ed] flex items-center justify-center text-[#8892a4] hover:text-[#1a1f2e] transition text-lg leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ─── Table ───────────────────────────────────────────
export function Table({ heads, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#f8f9fc]">
            {heads.map(h => <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-[#8892a4]">{h}</th>)}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
export function Tr({ children, className="" }) {
  return <tr className={`border-b border-[#eef0f5] hover:bg-[#f8f9fc] transition-colors ${className}`}>{children}</tr>;
}
export function Td({ children, className="" }) {
  return <td className={`py-3.5 px-4 text-[#2d3348] ${className}`}>{children}</td>;
}

// ─── Spinner ─────────────────────────────────────────
export function Spinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="relative w-9 h-9">
        <div className="absolute inset-0 rounded-full border-2 border-[#eef0f5]" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#4d7c6f] animate-spin" />
      </div>
    </div>
  );
}

// ─── Empty ───────────────────────────────────────────
export function Empty({ message="Tidak ada data" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-14 h-14 rounded-2xl bg-[#eef0f5] flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-[#c8cdd8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4"/>
        </svg>
      </div>
      <p className="text-sm text-[#8892a4] font-medium">{message}</p>
    </div>
  );
}

// ─── Select ──────────────────────────────────────────
export function Select({ label, id, options=[], error, className="", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">{label}</label>}
      <select id={id}
        className={`bg-[#eef0f5] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#1a1f2e] focus:outline-none focus:border-[#4d7c6f] focus:bg-white transition-all duration-150 cursor-pointer appearance-none ${error?"border-[#d94f4f]":""} ${className}`}
        {...props}>
        <option value="">— Pilih —</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p className="text-xs text-[#d94f4f] mt-0.5">{error}</p>}
    </div>
  );
}

// ─── Textarea ────────────────────────────────────────
export function Textarea({ label, id, error, rows=4, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-[#8892a4]">{label}</label>}
      <textarea id={id} rows={rows}
        className={`bg-[#eef0f5] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#1a1f2e] placeholder:text-[#c8cdd8] focus:outline-none focus:border-[#4d7c6f] focus:bg-white transition-all duration-150 resize-none ${error?"border-[#d94f4f]":""}`}
        {...props}/>
      {error && <p className="text-xs text-[#d94f4f] mt-0.5">{error}</p>}
    </div>
  );
}
