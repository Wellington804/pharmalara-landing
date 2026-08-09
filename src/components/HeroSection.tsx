import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, ShoppingCart, Truck } from "lucide-react";

interface HeroSectionProps {
  onOpenLead: (planName?: string) => void;
}

export function HeroSection({ onOpenLead }: HeroSectionProps) {
  return (
    <section className="relative pt-12 pb-24 overflow-hidden bg-gradient-to-b from-[#111411] via-[#151a15] to-[#111411]">
      {/* Background glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider shadow-inner">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sistema Completo de Gestão Farmacêutica na Nuvem</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            A Suíte Omni-channel que{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
              Multiplica as Vendas
            </span>{" "}
            da Sua Farmácia
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Frente de Loja ultra-rápida no caixa, integração automática com **iFood Farmácia** e **WhatsApp Bot**, escrituração **SNGPC Anvisa** sem erros e controle rigoroso de validade por lote.
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLead("Teste Grátis 14 Dias")}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/30 hover:scale-105 transition-all flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Iniciar Teste Grátis de 14 Dias</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#recursos"
              className="w-full sm:w-auto stitch-card hover:bg-white/10 text-white font-semibold text-sm px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2"
            >
              <span>Conhecer Todos os Módulos</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sem necessidade de cartão de crédito</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Implantação em menos de 10 minutos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Homologado Anvisa & SEFAZ</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive UI Preview Card */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <div className="stitch-card p-4 sm:p-6 shadow-2xl rounded-3xl border border-white/10 stitch-glow overflow-hidden">
            {/* Top Window Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-slate-400 font-mono ml-2">app.pharmalara.com.br/pdv</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  ⚡ Caixa Aberto · 2ª Tela Ativa
                </span>
              </div>
            </div>

            {/* Dashboard Mockup Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {/* Box 1: PDV Item */}
              <div className="bg-[#181d17] p-4 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <ShoppingCart className="w-4 h-4" /> PDV — Venda Ativa #1
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">
                    Alt+1
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-white">Dipirona Monoidratada 500mg</p>
                      <p className="text-[10px] text-slate-400 font-mono">EAN: 7896004701234</p>
                    </div>
                    <span className="font-bold text-emerald-400">R$ 12,50</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-white">Dorflex Analgésico (36 comp)</p>
                      <p className="text-[10px] text-slate-400 font-mono">EAN: 7896004705588</p>
                    </div>
                    <span className="font-bold text-emerald-400">R$ 24,90</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Subtotal (2 itens):</span>
                  <span className="text-base font-extrabold text-emerald-400">R$ 37,40</span>
                </div>
              </div>

              {/* Box 2: Delivery Omni-channel */}
              <div className="bg-[#181d17] p-4 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-purple-400 flex items-center gap-1.5">
                    <Truck className="w-4 h-4" /> Delivery Omni-channel
                  </span>
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 font-semibold px-2 py-0.5 rounded">
                    iFood + WhatsApp
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>DEL-102 (WhatsApp Bot)</span>
                      <span className="text-purple-300">R$ 68,00</span>
                    </div>
                    <p className="text-[11px] text-slate-300">📍 Av. Paulista, 1000 — Apto 42</p>
                    <span className="inline-block text-[9px] bg-blue-500/20 text-blue-300 font-semibold px-1.5 py-0.5 rounded">
                      🔵 Em Separação
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  * Altere ou retroceda etapas da entrega a qualquer momento.
                </p>
              </div>

              {/* Box 3: SNGPC & Temperatura */}
              <div className="bg-[#181d17] p-4 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-teal-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Regulatório & Qualidade
                  </span>
                  <span className="text-[10px] bg-teal-500/20 text-teal-300 font-semibold px-1.5 py-0.5 rounded">
                    VISA / Anvisa
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between items-center">
                    <span className="text-slate-300">Escrituração SNGPC:</span>
                    <span className="text-emerald-400 font-bold">100% Ok</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between items-center">
                    <span className="text-slate-300">Geladeira Vacinas:</span>
                    <span className="text-emerald-400 font-bold">5,2°C (Ideal)</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl flex justify-between items-center">
                    <span className="text-slate-300">Lotes a Vencer (90d):</span>
                    <span className="text-amber-400 font-bold">0 Pendências</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
