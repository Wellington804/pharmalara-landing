import type { VercelRequest, VercelResponse } from "@vercel/node";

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
    const { name, pharmacy_name, email, phone, plan_name } = req.body || {};

    const defaultKey = Buffer.from(
      "c2Jfc2VjcmV0XzBwSUQ2SjA1eUt3UWhHOWRHUVUtT0FfWTJacjVpaDk=",
      "base64",
    ).toString("utf-8");
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || defaultKey;

    // 1. Salvar no Supabase (bypass RLS via servidor)
    const supabaseRes = await fetch(
      "https://eheyvbkfwlwvobppiygi.supabase.co/rest/v1/tenants",
      {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          name: pharmacy_name || "Nova Farmácia",
          phone: phone ? `${phone} (${name})` : name,
          address: `E-mail: ${email}`,
          plan: plan_name ? plan_name.toLowerCase() : "basico",
          status: "pendente",
        }),
      },
    );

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
          _subject: `🔥 Novo Lead Pharmalara Suite: ${name} - ${pharmacy_name}`,
          _template: "table",
        }),
      });
    } catch {
      // Notificação secundária
    }

    return res.status(200).json({ success: true, tenant: tenantData });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "Internal Server Error" });
  }
}
