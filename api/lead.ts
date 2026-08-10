import type { VercelRequest, VercelResponse } from "@vercel/node";

function isNewSupabaseApiKey(value: string): boolean {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,POST");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Content-Type",
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { name, pharmacy_name, email, phone, plan_name } = body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Nome, e-mail e telefone são obrigatórios" });
    }

    const serviceKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      "sb_publishable_4PJSCCRTd0rwr0yZf5E-vw_Y5fV5nFp";
    const supabaseUrl =
      process.env.SUPABASE_URL ||
      process.env.VITE_SUPABASE_URL ||
      "https://eheyvbkfwlwvobppiygi.supabase.co";

    const headers: Record<string, string> = {
      apikey: serviceKey,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    };

    // Novas chaves do Supabase (sb_secret_ ou sb_publishable_) são opacas (não JWT).
    // O envio de "Authorization: Bearer sb_secret_..." resulta no erro HTTP 401 (Invalid JWT).
    if (!isNewSupabaseApiKey(serviceKey)) {
      headers["Authorization"] = `Bearer ${serviceKey}`;
    }

    // 1. Salvar no Supabase
    const supabaseRes = await fetch(`${supabaseUrl}/rest/v1/tenants`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: pharmacy_name || "Nova Farmácia",
        phone: `${phone} (${name})`,
        address: `E-mail: ${email}`,
        plan: plan_name ? plan_name.toLowerCase() : "basico",
        status: "pendente",
      }),
    });

    if (!supabaseRes.ok) {
      const errorText = await supabaseRes.text();
      console.error("[Lead API] Supabase Error:", supabaseRes.status, errorText);
      return res.status(supabaseRes.status).json({
        error: "Erro ao salvar lead no Supabase",
        details: errorText,
      });
    }

    const tenantData = await supabaseRes.json();

    // 2. Disparar notificação por e-mail
    try {
      await fetch("https://formsubmit.co/ajax/wellingtonnunes511@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          pharmacy_name,
          email,
          phone,
          plan_name: plan_name || "Teste Grátis 14 Dias",
          _subject: `🔥 Novo Lead Pharmalara Suite: ${name} - ${pharmacy_name || "Sem Nome"}`,
          _template: "table",
        }),
      });
    } catch (emailErr) {
      console.warn("[Lead API] Erro ao enviar notificação por e-mail:", emailErr);
    }

    return res.status(200).json({ success: true, tenant: tenantData });
  } catch (error: any) {
    console.error("[Lead API] Internal Error:", error);
    return res.status(500).json({ error: error?.message || "Internal Server Error" });
  }
}

