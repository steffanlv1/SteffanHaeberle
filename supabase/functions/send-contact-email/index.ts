import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { name, email, phone, company, service, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: name, email, message" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Save to database using service role key (bypasses RLS)
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { error: dbError } = await supabase.from("contact_messages").insert([
      { name, email, phone: phone || null, company: company || null, service: service || null, message },
    ]);

    if (dbError) {
      console.error("DB insert error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save message." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Send notification email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (resendKey) {
      const emailBody = `
New contact form submission from your website.

Name:    ${name}
Email:   ${email}
Phone:   ${phone || "—"}
Company: ${company || "—"}
Service: ${service || "—"}

Message:
${message}
      `.trim();

      const htmlBody = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px; background: #f9fafb;">
  <div style="background: white; border-radius: 16px; padding: 32px; border: 1px solid #e5e7eb;">
    <div style="background: linear-gradient(135deg, #1260C8, #3B92F5); border-radius: 12px; padding: 20px 24px; margin-bottom: 28px;">
      <h1 style="color: white; margin: 0; font-size: 20px; font-weight: 800;">New Contact Form Submission</h1>
      <p style="color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 13px;">From steffanhaeberle.com</p>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      ${[
        ["Name", name],
        ["Email", `<a href="mailto:${email}" style="color:#1260C8;">${email}</a>`],
        ["Phone", phone || "—"],
        ["Company", company || "—"],
        ["Service", service || "—"],
      ].map(([label, value]) => `
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 13px; color: #6b7280; width: 100px; vertical-align: top;">${label}</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 14px; color: #111827; font-weight: 500;">${value}</td>
        </tr>
      `).join("")}
    </table>

    <div style="background: #f9fafb; border-radius: 10px; padding: 18px; border-left: 3px solid #1260C8;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; margin: 0 0 10px; font-weight: 600;">Message</p>
      <p style="font-size: 14px; color: #374151; margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
    </div>

    <div style="margin-top: 24px; text-align: center;">
      <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #1260C8, #3B92F5); color: white; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-size: 14px; font-weight: 700;">Reply to ${name}</a>
    </div>
  </div>
</div>`;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Contact Form <onboarding@resend.dev>",
          to: ["steffan.haeberle@gmail.com"],
          reply_to: email,
          subject: `New inquiry from ${name}${service ? ` — ${service}` : ""}`,
          text: emailBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const resendErr = await resendRes.text();
        console.error("Resend error:", resendErr);
        // Message was saved to DB — don't fail the whole request over email
      }
    } else {
      console.warn("RESEND_API_KEY not set — email notification skipped, message saved to DB.");
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
