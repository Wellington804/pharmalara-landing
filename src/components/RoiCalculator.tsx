import { useState } from "react";
import { Calculator, TrendingUp, Clock, Sparkles, ArrowRight } from "lucide-react";

interface RoiCalculatorProps {
  onOpenLead: (planName?: string) => void;
}

export function RoiCalculator({ onOpenLead }: RoiCalculatorProps) {
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(120000);
  const [dailySalesCount, setDailySalesCount] = useState<number>(150);

  // ROI Math estimations
  const timeSavedHoursPerDay = Math.round((dailySalesCount * 0.8) / 60 * 10) / 10;
  const expiredLossPrevented = Math.round(monthlyRevenue * 0.015);
  const omniChannelSalesBoost = Math.round(monthlyRevenue * 0.22);
  const netEstimatedGainMonthly = expiredLossPrevented + omniChannelSalesBoost;

  const formatBrl = (val: number) =>
    val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <section id="roi" className="py-24 bg-[#141914] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Description */}
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 bg-teal-500/10 px-3.5 py-1 rounded-full border border-teal-500/20 inline-flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              Calculadora de Retorno sobre Investimento
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Veja Quanto a Sua Farmácia Pode{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Economizar e Lucrar
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              O Pharmalara Suite elimina erros manuais no caixa, evita perdas por medicamentos com validade vencida e expande seu faturamento com vendas automáticas via iFood e WhatsApp Bot.
            </p>

            <div className="space-y-4 pt-2 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Atendimento no caixa <strong>5x mais rápido</strong> com atalhos F1-F10 e bipe rápido.</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                <TrendingUp className="w-5 h-5 text-teal-400 shrink-0" />
                <span>Zero multas sanitárias com escrituração SNGPC e controle de temperatura 100% Ok.</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Calculator Card */}
          <div className="stitch-card p-6 sm:p-8 border border-white/10 stitch-glow space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center justify-between">
              <span>Simule o Potencial da Sua Drogaria</span>
              <Sparkles className="w-5 h-5 text-emerald-400" />
            </h3>

            {/* Slider 1: Faturamento Mensal */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Faturamento Mensal Atual:</span>
                <span className="text-emerald-400 font-mono text-sm font-bold">
                  {formatBrl(monthlyRevenue)}
                </span>
              </div>
              <input
                type="range"
                min={30000}
                max={500000}
                step={10000}
                value={monthlyRevenue}
                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Slider 2: Vendas Diárias */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Atendimentos / Vendas por Dia:</span>
                <span className="text-teal-400 font-mono text-sm font-bold">
                  {dailySalesCount} atendimentos/dia
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={600}
                step={10}
                value={dailySalesCount}
                onChange={(e) => setDailySalesCount(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400"
              />
            </div>

            {/* Output Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 bg-[#181d17] rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 block font-medium">Tempo Economizado no Caixa:</span>
                <span className="text-xl font-extrabold text-white font-mono flex items-center gap-1">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  {timeSavedHoursPerDay}h / dia
                </span>
              </div>

              <div className="p-4 bg-[#181d17] rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 block font-medium">Redução de Perdas por Validade:</span>
                <span className="text-xl font-extrabold text-emerald-400 font-mono">
                  {formatBrl(expiredLossPrevented)}/mês
                </span>
              </div>
            </div>

            {/* Net Gain Total Box */}
            <div className="p-5 bg-gradient-to-r from-emerald-950/80 to-teal-950/80 rounded-2xl border border-emerald-500/30 space-y-2 text-center">
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-300">
                Ganho Potencial de Faturamento + Economia Estimado:
              </span>
              <div className="text-3xl font-extrabold text-emerald-400 font-mono">
                {formatBrl(netEstimatedGainMonthly)} <span className="text-xs font-sans font-normal text-slate-300">/ mês</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenLead("Simulação de ROI")}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Quero Alcançar Este Resultado na Minha Farmácia</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
