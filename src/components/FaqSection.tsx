import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "Como funciona o teste grátis de 14 dias?",
    answer:
      "Você cria sua conta em menos de 2 minutos sem precisar cadastrar cartão de crédito. Durante os 14 dias, você tem acesso total a todas as funcionalidades do sistema para testar com sua equipe.",
  },
  {
    question: "Como é feita a migração dos dados da minha farmácia atual?",
    answer:
      "O Pharmalara Suite possui importador automático de cadastros de produtos e clientes via arquivo XML de NF-e ou planilhas Excel. Nossa equipe de suporte auxilia em todo o processo sem interromper as vendas da loja.",
  },
  {
    question: "O módulo SNGPC está totalmente homologado na Anvisa?",
    answer:
      "Sim. O módulo realiza a escrituração digital de medicamentos sujeitos a controle especial (Portaria 344/98 e Antimicrobianos) e gera o arquivo XML no padrão exato exigido pelo portal SNGPC da Anvisa.",
  },
  {
    question: "Preciso instalar algum programa no meu computador?",
    answer:
      "Não. O Pharmalara Suite é 100% web e opera na nuvem. Você pode acessar pelo navegador do computador, notebook ou tablet. Para a impressão de cupons fiscais e leitores USB, nosso agente leve conecta automaticamente.",
  },
  {
    question: "Como funciona a emissão de NFC-e em caso de queda de internet?",
    answer:
      "O sistema possui modo de contingência offline automática. Suas vendas continuam sendo registradas no caixa e os cupons fiscais são transmitidos automaticamente para a SEFAZ assim que a conexão é reestabelecida.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#141914] relative border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            Tire Suas Dúvidas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Perguntas Frequentes sobre o Pharmalara Suite
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="stitch-card border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
