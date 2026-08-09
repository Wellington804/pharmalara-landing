import { useState } from "react";
import { Sparkles, X, CheckCircle2, Shield } from "lucide-react";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  planName?: string;
}

export function LeadModal({ open, onClose, planName }: LeadModalProps) {
  const [name, setName] = useState("");
  const [pharmacyName, setPharmacyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setIsSubmitting(false);
    setName("");
    setPharmacyName("");
    setEmail("");
    setPhone("");
    onClose();
  };

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const leadPayload = {
      name,
      pharmacy_name: pharmacyName,
      email,
      phone,
      plan_name: planName || "Teste Grátis 14 Dias",
      _subject: `🔥 Novo Lead Pharmalara Suite: ${name} - ${pharmacyName}`,
      _template: "table",
      _captcha: "false",
    };

    try {
      // 1. Enviar notificação por e-mail via FormSubmit para wellingtonnunes511@gmail.com
      await fetch("https://formsubmit.co/ajax/wellingtonnunes511@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(leadPayload),
      });
    } catch (err) {
      console.warn("Erro ao enviar notificação de e-mail:", err);
    }

    try {
      // 2. Salvar o pedido de teste na tabela de Tenants (Farmácias Pendentes) no Supabase
      fetch("https://eheyvbkfwlwvobppiygi.supabase.co/rest/v1/tenants", {
        method: "POST",
        headers: {
          apikey: "sb_publishable_4PJSCCRTd0rwr0yZf5E-vw_Y5fV5nFp",
          Authorization: "Bearer sb_publishable_4PJSCCRTd0rwr0yZf5E-vw_Y5fV5nFp",
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: pharmacyName,
          phone: `${phone} (${name})`,
          address: `E-mail: ${email}`,
          plan: planName ? planName.toLowerCase() : "basico",
          status: "pendente",
        }),
      }).catch(() => {});
    } catch {
      // Ignorar em caso de indisponibilidade de rede
    }

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="stitch-card max-w-lg w-full p-6 sm:p-8 border border-white/20 shadow-2xl rounded-3xl relative animate-in fade-in zoom-in duration-200">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Solicitação Recebida com Sucesso!</h3>
            <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
              Obrigado, <strong>{name}</strong>! Sua solicitação foi recebida com sucesso. Nossa equipe técnica entrará em contato com você em breve.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-8 py-3 rounded-xl transition cursor-pointer shadow-lg shadow-emerald-600/30"
              >
                Concluir
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20 inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {planName ? `Interesse no Plano: ${planName}` : "Teste Grátis 14 Dias"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Experimente o Pharmalara na Sua Farmácia
              </h3>
              <p className="text-xs text-slate-400">
                Preencha seus dados para receber o acesso de teste sem qualquer compromisso.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Seu Nome Completo *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Dra. Ana Paula Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#181d17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Nome da Farmácia / Drogaria *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Farmácia Vida & Saúde"
                  value={pharmacyName}
                  onChange={(e) => setPharmacyName(e.target.value)}
                  className="w-full bg-[#181d17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">E-mail Profissional *</label>
                <input
                  required
                  type="email"
                  placeholder="contato@suafarmacia.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#181d17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">WhatsApp / Telefone *</label>
                <input
                  required
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#181d17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Enviando solicitação..." : "Liberar Meu Acesso de 14 Dias Grátis"}
            </button>

            <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
              <Shield className="w-3 h-3 text-emerald-400" /> Seus dados estão seguros e protegidos pela LGPD.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
