import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0e110e] border-t border-white/10 text-slate-400 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-lg">pill</span>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Pharmalara <span className="text-emerald-400 font-light">Suite</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              A suíte completa de gestão omni-channel para farmácias e drogarias que buscam tecnologia, velocidade no PDV e total conformidade com a Anvisa e SEFAZ.
            </p>
          </div>

          {/* Col 2: Soluções */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Módulos & Soluções</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#recursos" className="hover:text-emerald-400 transition">Frente de Loja & PDV</a></li>
              <li><a href="#recursos" className="hover:text-emerald-400 transition">Estoque & Lotes de Validade</a></li>
              <li><a href="#recursos" className="hover:text-emerald-400 transition">SNGPC Anvisa (Portaria 344)</a></li>
              <li><a href="#recursos" className="hover:text-emerald-400 transition">Delivery iFood + WhatsApp</a></li>
              <li><a href="#recursos" className="hover:text-emerald-400 transition">Controle de Temperatura</a></li>
            </ul>
          </div>

          {/* Col 3: Planos & Preços */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Planos SaaS</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#planos" className="hover:text-emerald-400 transition">Plano Essencial Drogarias</a></li>
              <li><a href="#planos" className="hover:text-emerald-400 transition">Plano Pro Farmácia</a></li>
              <li><a href="#planos" className="hover:text-emerald-400 transition">Plano Enterprise Omni-channel</a></li>
              <li><a href="#roi" className="hover:text-emerald-400 transition">Calculadora de ROI</a></li>
            </ul>
          </div>

          {/* Col 4: Conformidade & Legislação */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Segurança & Legal</h4>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Shield className="w-4 h-4" /> 100% Protegido pela LGPD
              </p>
              <p className="text-[11px]">
                Homologado para emissão de cupons NFC-e e transmissão XML SNGPC Anvisa em todo o território nacional.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Pharmalara Suite Enterprise. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido com excelência para a saúde e varejo farmacêutico.
          </p>
        </div>
      </div>
    </footer>
  );
}
