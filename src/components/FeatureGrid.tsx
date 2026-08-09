import {
  ShoppingCart,
  Boxes,
  Truck,
  ShieldCheck,
  Thermometer,
  Wallet,
  FileText,
  ShoppingBag,
  FileBarChart,
  CheckCircle2,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShoppingCart,
    title: "PDV Ultra-Rápido & Atalhos F1-F10",
    description:
      "Vendas no balcão com leitor USB/Bluetooth ou pela câmera do celular. Suporte a multi-abas de vendas simultâneas e 2ª Tela do Cliente.",
    tag: "Frente de Loja",
    color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
  {
    icon: Boxes,
    title: "Estoque Inteligente por Lote & Validade",
    description:
      "Controle sanitize de medicamentos por número de lote e data de expiração. Alertas automáticos de vencimento próximo (90 dias) e curva ABC.",
    tag: "Estoque & Lotes",
    color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    icon: Truck,
    title: "Delivery Omni-channel & Hub iFood",
    description:
      "Integração centralizada para iFood Farmácia, WhatsApp Bot e Vendas por Telefone. Altere ou retroceda etapas de entrega com 1 clique.",
    tag: "Omni-channel",
    color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  },
  {
    icon: ShieldCheck,
    title: "SNGPC Anvisa (Portaria 344/98)",
    description:
      "Escrituração digital simplificada para psicotrópicos e antimicrobianos. Exportação de arquivo XML sanitário 100% no padrão Anvisa.",
    tag: "Regulatório",
    color: "text-teal-400 border-teal-500/30 bg-teal-500/10",
  },
  {
    icon: Thermometer,
    title: "Controle de Temperatura & Umidade",
    description:
      "Registro diário de termo-higrômetros para geladeiras de vacinas/insulinas (2°C a 8°C) e ambiente, garantindo conformidade com a VISA.",
    tag: "Qualidade",
    color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  },
  {
    icon: Wallet,
    title: "Caixa Diário & Movimentações",
    description:
      "Abertura de turno, conciliação cega de meios de pagamento (Dinheiro, PIX, Cartão) e controle rigoroso de sangrias e suprimentos.",
    tag: "Financeiro",
    color: "text-green-400 border-green-500/30 bg-green-500/10",
  },
  {
    icon: FileText,
    title: "Fiscal & Emissão de NFC-e / SAT",
    description:
      "Emissão automática de cupons fiscais eletrônicos com Certificado A1. Suporte a contingência offline em caso de instabilidade na SEFAZ.",
    tag: "Fiscal",
    color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
  },
  {
    icon: ShoppingBag,
    title: "Compras EDI Direct WebService",
    description:
      "Envio direto de pedidos de cotação e compra para distribuidoras farmacêuticas via API WebService sem intermediários manuais.",
    tag: "Suprimentos",
    color: "text-pink-400 border-pink-500/30 bg-pink-500/10",
  },
  {
    icon: FileBarChart,
    title: "Relatórios DRE & Desempenho",
    description:
      "Visão gerencial completa de margem de lucro por produto, ranking de vendas por operador, balanço mensal e curva de crescimento.",
    tag: "Gerencial",
    color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  },
];

export function FeatureGrid() {
  return (
    <section id="recursos" className="py-24 bg-[#111411] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
            Tudo o que sua farmácia precisa
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Um Ecossistema Completo de Soluções Farmacêuticas
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Projetado especificamente para drogarias, farmácias de manipulação e redes que buscam eficiência operacional e aumento das vendas.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="stitch-card p-6 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl border ${f.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 bg-white/5 px-2 py-0.5 rounded-lg border border-white/10">
                      {f.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {f.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">{f.description}</p>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Recurso Homologado</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
