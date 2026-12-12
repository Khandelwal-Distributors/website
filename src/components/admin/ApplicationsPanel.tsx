import { useEffect, useMemo, useState } from "react";
import { Download, ExternalLink, FileText, Loader2, Phone, RefreshCw, Search, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JOBS } from "@/data/jobs";
import type { ParsedResume } from "@/lib/resume-parser";

interface Application {
  id: string;
  job_slug: string;
  job_title: string;
  name: string;
  phone: string;
  email: string | null;
  city: string | null;
  experience_years: number | null;
  message: string | null;
  resume_path: string | null;
  resume_name: string | null;
  resume_parsed: ParsedResume | null;
  source: string | null;
  status: Status;
  notes: string | null;
  created_at: string;
}

const STATUSES = ["new", "shortlisted", "interview", "hired", "rejected"] as const;
type Status = (typeof STATUSES)[number];
const STATUS_STYLE: Record<Status, string> = {
  new: "bg-blue-100 text-blue-800",
  shortlisted: "bg-amber-100 text-amber-800",
  interview: "bg-purple-100 text-purple-800",
  hired: "bg-green-100 text-green-800",
  rejected: "bg-gray-200 text-gray-700",
};

const call = async (action: string, body: Record<string, unknown> = {}) => {
  const admin_code = localStorage.getItem("admin_code");
  const { data, error } = await supabase.functions.invoke("admin-applications", { body: { action, admin_code, ...body } });
  if (error) throw error;
  if (data?.error) throw new Error(data.error);
  return data;
};

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export default function ApplicationsPanel() {
  const { toast } = useToast();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [job, setJob] = useState("all");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [q, setQ] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = async () => {
    setLoading(true);
    try {
      const data = await call("list");
      setApps(data.applications ?? []);
    } catch (e) {
      toast({ title: "Couldn't load applications", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return apps.filter(
      (a) =>
        (job === "all" || a.job_slug === job) &&
        (status === "all" || a.status === status) &&
        (!needle ||
          [a.name, a.phone, a.email, a.city, a.message, a.resume_parsed?.skills?.join(" ")].some((v) => v?.toLowerCase().includes(needle))),
    );
  }, [apps, job, status, q]);

  const counts = useMemo(() => Object.fromEntries(STATUSES.map((s) => [s, apps.filter((a) => a.status === s).length])), [apps]);

  const update = async (a: Application, patch: Partial<Pick<Application, "status" | "notes">>) => {
    try {
      const data = await call("update", { id: a.id, data: patch });
      setApps((list) => list.map((x) => (x.id === a.id ? { ...x, ...data.application } : x)));
      toast({ title: "Saved" });
    } catch (e) {
      toast({ title: "Couldn't save", description: (e as Error).message, variant: "destructive" });
    }
  };

  const openResume = async (a: Application) => {
    const win = window.open("", "_blank");
    try {
      const data = await call("resume_url", { id: a.id });
      if (win) win.location.href = data.url;
      else window.location.href = data.url;
    } catch (e) {
      win?.close();
      toast({ title: "Couldn't open resume", description: (e as Error).message, variant: "destructive" });
    }
  };

  const remove = async (a: Application) => {
    if (!confirm(`Delete the application from ${a.name}? This also deletes the resume.`)) return;
    try {
      await call("delete", { id: a.id });
      setApps((list) => list.filter((x) => x.id !== a.id));
    } catch (e) {
      toast({ title: "Couldn't delete", description: (e as Error).message, variant: "destructive" });
    }
  };

  const exportCsv = () => {
    const head = ["Date", "Job", "Name", "Phone", "Email", "City", "Experience (yrs)", "Status", "Skills", "Education", "Message", "Notes", "Source"];
    const rows = shown.map((a) => [
      when(a.created_at), a.job_title, a.name, a.phone, a.email, a.city, a.experience_years ?? a.resume_parsed?.experienceYears, a.status,
      a.resume_parsed?.skills?.join(", "), a.resume_parsed?.education?.join(", "), a.message, a.notes, a.source,
    ]);
    const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `job-applications-${new Date().toISOString().slice(0, 10)}.csv` });
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Job Applications</h2>
          <p className="text-sm text-muted-foreground">
            {apps.length} total · {STATUSES.map((s) => `${counts[s] ?? 0} ${s}`).join(" · ")}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={exportCsv} disabled={!shown.length}>
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-[1fr_220px_180px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, city, skills…" className="pl-9" />
        </div>
        <Select value={job} onValueChange={setJob}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All jobs</SelectItem>
            {JOBS.map((j) => (
              <SelectItem key={j.slug} value={j.slug}>{j.title}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      ) : !shown.length ? (
        <p className="py-12 text-center text-muted-foreground">{apps.length ? "No applications match these filters." : "No applications yet."}</p>
      ) : (
        <div className="space-y-3">
          {shown.map((a) => {
            const p = a.resume_parsed;
            const digits = a.phone.replace(/\D/g, "");
            return (
              <Card key={a.id}>
                <CardContent className="space-y-3 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold">{a.name}</h3>
                        <Badge className={`${STATUS_STYLE[a.status]} capitalize`}>{a.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {a.job_title} · {when(a.created_at)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button asChild size="sm" variant="outline">
                        <a href={`tel:${a.phone}`}><Phone className="mr-1.5 h-4 w-4" />{a.phone.replace(/^\+91/, "+91 ")}</a>
                      </Button>
                      <Button asChild size="sm" variant="outline">
                        <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer">WhatsApp <ExternalLink className="ml-1.5 h-3.5 w-3.5" /></a>
                      </Button>
                      {a.resume_path && (
                        <Button size="sm" variant="outline" onClick={() => openResume(a)}>
                          <FileText className="mr-1.5 h-4 w-4" /> Resume
                        </Button>
                      )}
                      <Select value={a.status} onValueChange={(v) => update(a, { status: v as Status })}>
                        <SelectTrigger className="h-9 w-[140px] capitalize"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {STATUSES.map((s) => (
                            <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button size="sm" variant="ghost" onClick={() => remove(a)} aria-label="Delete application">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    {a.email && (<div><dt className="inline text-muted-foreground">Email: </dt><dd className="inline"><a className="underline" href={`mailto:${a.email}`}>{a.email}</a></dd></div>)}
                    {a.city && (<div><dt className="inline text-muted-foreground">City: </dt><dd className="inline">{a.city}</dd></div>)}
                    {(a.experience_years ?? p?.experienceYears) !== undefined && (a.experience_years ?? p?.experienceYears) !== null && (
                      <div><dt className="inline text-muted-foreground">Experience: </dt><dd className="inline">{a.experience_years ?? p?.experienceYears} yrs{a.experience_years === null ? " (from resume)" : ""}</dd></div>
                    )}
                    {a.source && (<div className="truncate"><dt className="inline text-muted-foreground">Source: </dt><dd className="inline">{a.source}</dd></div>)}
                  </dl>

                  {a.message && <p className="rounded-md bg-muted/50 p-3 text-sm">{a.message}</p>}

                  {p && p.method !== "unsupported" && (
                    <details className="rounded-md border p-3 text-sm">
                      <summary className="cursor-pointer font-medium">
                        From the resume: {[p.education?.join(", "), p.skills?.slice(0, 6).join(", ")].filter(Boolean).join(" · ") || "text only"}
                      </summary>
                      <div className="mt-2 space-y-2">
                        {p.skills?.length > 0 && (
                          <div className="flex flex-wrap gap-1">{p.skills.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}</div>
                        )}
                        {p.phones?.filter((x) => x !== a.phone).length > 0 && <p>Other numbers in resume: {p.phones.filter((x) => x !== a.phone).join(", ")}</p>}
                        {p.email && p.email !== a.email && <p>Email in resume: {p.email}</p>}
                        <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded bg-muted/50 p-2 font-sans text-xs">{p.excerpt}</pre>
                        <p className="text-xs text-muted-foreground">Read by: {p.method}{a.resume_name ? ` · ${a.resume_name}` : ""}</p>
                      </div>
                    </details>
                  )}

                  <div className="flex gap-2">
                    <Textarea
                      rows={1}
                      placeholder="Notes (interview date, feedback…)"
                      value={notes[a.id] ?? a.notes ?? ""}
                      onChange={(e) => setNotes((n) => ({ ...n, [a.id]: e.target.value }))}
                      className="min-h-[38px] text-sm"
                    />
                    {(notes[a.id] ?? a.notes ?? "") !== (a.notes ?? "") && (
                      <Button size="sm" onClick={() => update(a, { notes: notes[a.id] })}>Save</Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
