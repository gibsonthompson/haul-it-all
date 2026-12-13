"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import Icon from "@/components/Icon";

// value = what the admin pipeline stores (lib/pipeline.js SERVICE_OPTIONS)
const SERVICES = [
  { value: "Junk Removal", label: "Junk Removal" },
  { value: "Dumpster Rental", label: "Dumpster Rental" },
  { value: "Demolition", label: "Demolition" },
  { value: "Not Sure", label: "Not Sure Yet" },
];

const MAX_PHOTOS = 6;
const BODY_BUDGET = 4 * 1024 * 1024; // Vercel caps request bodies near 4.5 MB

// Shrink a photo to max 1600px JPEG in the browser. Falls back to the original.
async function shrink(file) {
  try {
    if (!file.type.startsWith("image/")) return null;
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.8));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export default function QuoteForm({ defaultService = "Junk Removal" }) {
  const pathname = usePathname();
  const [form, setForm] = useState({ name: "", phone: "", location: "", service: defaultService, details: "", company: "" });
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const valid = form.name.trim() && form.phone.replace(/\D/g, "").length >= 10;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!valid || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const fd = new FormData();
      for (const k of ["name", "phone", "location", "service", "details", "company"]) fd.append(k, form[k]);
      fd.append("page", pathname || "/");
      let used = 0;
      for (const p of photos.slice(0, MAX_PHOTOS)) {
        const f = await shrink(p);
        if (!f || used + f.size > BODY_BUDGET) continue;
        used += f.size;
        fd.append("photos", f);
      }
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    const first = form.name.trim().split(" ")[0];
    const nice = first.charAt(0).toUpperCase() + first.slice(1);
    return (
      <div className="frame bg-green p-8 text-ink" role="status">
        <div className="mb-3 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-bone">
          <Icon name="check" className="h-6 w-6" stroke={2.5} />
        </div>
        <p className="font-display text-3xl">Got It, {nice}.</p>
        <p className="mt-2 text-sm font-medium leading-relaxed">
          We'll reach out shortly with your price. Sooner? Call or text{" "}
          <a href={site.phoneHref} className="font-extrabold underline">{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="frame relative bg-bone p-6 sm:p-7" noValidate>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Name" required>
          <input value={form.name} onChange={set("name")} autoComplete="name" placeholder="Jordan Miller" className={inputCls} style={{ fontSize: 16 }} />
        </Field>
        <Field label="Phone" required>
          <input value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="(770) 000-0000" className={inputCls} style={{ fontSize: 16 }} />
        </Field>
      </div>

      <div className="mt-3.5">
        <Field label="City or zip">
          <input value={form.location} onChange={set("location")} placeholder="Alpharetta or 30009" className={inputCls} style={{ fontSize: 16 }} />
        </Field>
      </div>

      <fieldset className="mt-3.5">
        <legend className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-ink-soft">What do you need?</legend>
        <div role="radiogroup" aria-label="What do you need?" className="grid grid-cols-2 gap-2">
          {SERVICES.map((s) => {
            const on = form.service === s.value;
            return (
              <button
                key={s.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setForm((f) => ({ ...f, service: s.value }))}
                className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-sm font-extrabold transition-colors ${
                  on ? "border-ink bg-ink text-green" : "border-ink/25 bg-white text-ink hover:border-ink"
                }`}
              >
                {on && <Icon name="check" className="h-4 w-4" stroke={3} />}
                {s.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-3.5">
        <Field label="Details (optional)">
          <textarea value={form.details} onChange={set("details")} rows={2} placeholder="A garage full of furniture and a couple appliances..." className={`${inputCls} resize-none`} style={{ fontSize: 16 }} />
        </Field>
      </div>

      <label className="mt-3.5 flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-ink/40 bg-white px-4 py-3 text-sm font-bold text-ink-soft transition-colors hover:border-ink">
        <Icon name="camera" className="h-5 w-5 text-green-deep" />
        {photos.length ? `${photos.length} photo${photos.length > 1 ? "s" : ""} added` : "Add photos for a faster, exact price"}
        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setPhotos(Array.from(e.target.files || []).slice(0, MAX_PHOTOS))} />
      </label>

      {/* Honeypot: off-screen for people, bots fill it */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} /></label>
      </div>

      {error && (
        <p role="alert" className="mt-3.5 rounded-xl border-2 border-ink bg-white px-4 py-3 text-sm font-bold text-ink">
          {error} You can also call or text <a href={site.phoneHref} className="underline">{site.phone}</a>.
        </p>
      )}

      <button type="submit" disabled={!valid || status === "sending"}
        className="mt-5 w-full rounded-full border-2 border-ink bg-green px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green disabled:opacity-50">
        {status === "sending" ? "Sending..." : "Get My Free Price"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">No spam, no pushy sales. Just a fast, fair price.</p>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border-2 border-ink/25 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink";

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-ink-soft">
        {label}{required && <span className="text-green-deep"> *</span>}
      </span>
      {children}
    </label>
  );
}
