import { useState } from "react";
import { Sparkles, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenLead: (planName?: string) => void;
}

export function Navbar({ onOpenLead }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#111411]/80 backdrop-blur-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-all">
            <div className="w-full h-full bg-[#111411] rounded-[14px] flex items-center justify-center">
              <span className="material-symbols-outlined text-emerald-400 text-2xl">pill</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1">
              Pharmalara <span className="text-emerald-400 font-light">Suite</span>
            </span>
            <span className="text-[10px] tracking-widest text-emerald-400 uppercase font-semibold">
              Enterprise Omni-channel
            </span>
          </div>
        </a>

        {/* Nav Links Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
          <a href="#recursos" className="hover:text-emerald-400 transition-colors">
            Funcionalidades
          </a>
          <a href="#roi" className="hover:text-emerald-400 transition-colors">
            Calculadora ROI
          </a>
          <a href="#planos" className="hover:text-emerald-400 transition-colors">
            Planos & Preços
          </a>
          <a href="#faq" className="hover:text-emerald-400 transition-colors">
            FAQ
          </a>
        </nav>

        {/* Actions Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://pharmalara-suite.vercel.app/auth"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-xl transition"
          >
            Acessar Sistema
          </a>

          <button
            type="button"
            onClick={() => onOpenLead("Teste Grátis 14 Dias")}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Teste Grátis 14 Dias</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#181d17] border-b border-white/10 px-6 py-6 space-y-4 text-sm font-semibold">
          <a
            href="#recursos"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-emerald-400"
          >
            Funcionalidades
          </a>
          <a
            href="#roi"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-emerald-400"
          >
            Calculadora ROI
          </a>
          <a
            href="#planos"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-emerald-400"
          >
            Planos & Preços
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-emerald-400"
          >
            FAQ
          </a>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLead("Teste Grátis 14 Dias");
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Experimentar Grátis</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
