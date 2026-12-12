// Admin access to job applications: list, update status/notes, delete, and a short-lived link to
// download a resume. "verify" lets the admin login check the code on the server. Checks ADMIN_PANEL_CODE like the other admin-* functions.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const STATUSES = ["new", "shortlisted", "interview", "hired", "rejected"];

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { admin_code, action, id, data } = await req.json();
    const ADMIN_PANEL_CODE = Deno.env.get("ADMIN_PANEL_CODE");
    if (!ADMIN_PANEL_CODE) return json({ error: "ADMIN_PANEL_CODE not configured" }, 500);
    if (!admin_code || admin_code !== ADMIN_PANEL_CODE) return json({ error: "Unauthorized: invalid admin code" }, 401);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    if (action === "verify") return json({ success: true });

    if (action === "list") {
      const { data: rows, error } = await supabase
        .from("job_applications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return json({ success: true, applications: rows });
    }

    if (!id) return json({ error: "Missing id" }, 400);

    if (action === "update") {
      const patch: Record<string, unknown> = {};
      if (data?.status !== undefined) {
        if (!STATUSES.includes(data.status)) return json({ error: "Invalid status" }, 400);
        patch.status = data.status;
      }
      if (data?.notes !== undefined) patch.notes = String(data.notes).slice(0, 5000);
      const { data: row, error } = await supabase.from("job_applications").update(patch).eq("id", id).select().single();
      if (error) throw error;
      return json({ success: true, application: row });
    }

    if (action === "resume_url") {
      const { data: row, error } = await supabase.from("job_applications").select("resume_path").eq("id", id).single();
      if (error) throw error;
      if (!row?.resume_path) return json({ error: "No resume attached" }, 404);
      const { data: signed, error: signError } = await supabase.storage.from("resumes").createSignedUrl(row.resume_path, 300);
      if (signError) throw signError;
      return json({ success: true, url: signed.signedUrl });
    }

    if (action === "delete") {
      const { data: row } = await supabase.from("job_applications").select("resume_path").eq("id", id).single();
      if (row?.resume_path) await supabase.storage.from("resumes").remove([row.resume_path]);
      const { error } = await supabase.from("job_applications").delete().eq("id", id);
      if (error) throw error;
      return json({ success: true });
    }

    return json({ error: "Invalid action" }, 400);
  } catch (err) {
    console.error("admin-applications error", err);
    return json({ error: (err as Error)?.message || "Internal error" }, 500);
  }
});
