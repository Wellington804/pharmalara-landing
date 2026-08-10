import { Check, Sparkles } from "lucide-react";

interface PricingSectionProps {
  onOpenLead: (planName?: string) => void;
}

const PLANS = [
  {
    id: "essencial",
    name: "Essencial",
    badge: "Drogarias Pequenas",
    price: "R$ 199",
    period: "/mês",
    desc: "Ideal para drogarias de bairro focadas no atendimento de balcão e controle básico de estoque.",
    popular: false,
    features: [
      "PDV — Venda rápida com Atalhos F1-F10",
      "Leitor de Código de Barras (Câmera & USB)",
      "Gestão de Estoque por Lote e Validade",
      "Controle de Caixa Diário e Sangrias",
      "Até 3 Usuários Simultâneos",
      "Suporte por E-mail e Chat",
    ],
  },
  {
    id: "pro",
    name: "Pro Farmácia",
    badge: "Mais Popular",
    price: "R$ 399",
    period: "/mês",
    desc: "Conformidade sanitária e fiscal completa para farmácias operacionais modernas.",
    popular: true,
    features: [
      "Tudo do Plano Essencial +",
      "Escrituração SNGPC Anvisa (Portaria 344/98)",
      "Emissão Fiscal NFC-e & Contingência SEFAZ",
      "Controle de Temperatura & Geladeiras (VISA)",
      "Compras EDI Direct via WebService",
      "Relatórios DRE & Curva ABC de Produtos",
      "Até 10 Usuários Simultâneos",
      "Suporte Prioritário por WhatsApp",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Omni-channel",
    badge: "Redes & Delivery",
    price: "R$ 699",
    period: "/mês",
    desc: "Para redes de farmácias e drogarias com alto volume de entregas e integrações.",
    popular: false,
    features: [
      "Tudo do Plano Pro Farmácia +",
      "Hub Delivery Omni-channel (iFood + WhatsApp)",
      "Edição e Reversão de Etapas de Entrega",
      "Display do Cliente (Segunda Tela em tempo real)",
      "Multi-unidades / Multi-farmácias Ativas",
      "Usuários Ilimitados",
      "Gerente de Conta Dedicado",
    ],
  },
];

export function PricingSection({ onOpenLead }: PricingSectionProps) {
  return (
    <section id="planos" className="py-24 bg-[#111411] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
            Tabela Transparente de Planos
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Planos Sob Medida para o Tamanho da Sua Drogaria
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Sem fidelidade ou taxa de cancelamento. Teste gratuitamente por 14 dias sem cartão de crédito.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`stitch-card p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? "border-2 border-emerald-500 shadow-2xl scale-105 z-10 bg-gradient-to-b from-[#192319] via-[#181d17] to-[#181d17]"
                  : "border border-white/10 hover:border-emerald-500/40"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-400 text-[#111411] text-[11px] font-extrabold px-4 py-1 rounded-full shadow-lg uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  {!plan.popular && (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 pt-2 border-t border-white/10">
                  <span className="text-4xl font-extrabold text-white font-mono">{plan.price}</span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>

                <ul className="space-y-3 pt-4 border-t border-white/10 text-xs">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-200">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => onOpenLead(plan.name)}
                  className={`w-full font-bold text-xs py-3.5 rounded-xl transition-all cursor-pointer ${
                    plan.popular
                      ? "bg-emerald-500 hover:bg-emerald-400 text-[#111411] shadow-lg shadow-emerald-500/30 hover:scale-105"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  Contratar / Testar 14 Dias Grátis
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
