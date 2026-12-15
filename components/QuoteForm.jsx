"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site, areas } from "@/lib/site";
import Icon from "@/components/Icon";

// value = what the admin pipeline stores (lib/pipeline.js SERVICE_OPTIONS)
const SERVICES = [
  { value: "Junk Removal", label: "Junk Removal" },
  { value: "Dumpster Rental", label: "Dumpster Rental" },
  { value: "Demolition", label: "Demolition" },
  { value: "Not Sure", label: "Not Sure Yet" },
];

const CITY_OPTIONS = [...areas].sort((a, b) => a.localeCompare(b));
const OTHER = "Other";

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
  const [city, setCity] = useState(""); // a listed city, OTHER, or "" (none picked)
  const [otherLocation, setOtherLocation] = useState("");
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
      for (const k of ["name", "phone", "service", "details", "company"]) fd.append(k, form[k]);
      fd.append("location", city === OTHER ? otherLocation.trim() : city);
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
          Your quote request was sent. If you need to add anything, call{" "}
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
        <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-ink-soft">City</span>
        <CityPicker value={city} onChange={setCity} />
        {city === OTHER && (
          <input
            value={otherLocation}
            onChange={(e) => setOtherLocation(e.target.value)}
            aria-label="Your city or zip"
            placeholder="Your city or zip"
            autoFocus
            className={`${inputCls} mt-2`}
            style={{ fontSize: 16 }}
          />
        )}
      </div>

      <fieldset className="mt-3.5">
        <legend className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-ink-soft">What do you need?</legend>
        <div className="grid grid-cols-2 gap-2">
          {SERVICES.map((service) => {
            const selected = form.service === service.value;
            return (
              <label key={service.value} className="relative cursor-pointer">
                <input
                  className="peer sr-only"
                  type="radio"
                  name="service"
                  value={service.value}
                  checked={selected}
                  onChange={set("service")}
                />
                <span className={`flex h-full min-h-11 items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-center text-sm font-extrabold transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                  selected ? "border-ink bg-ink text-green" : "border-ink/25 bg-white text-ink hover:border-ink"
                }`}>
                  {selected && <Icon name="check" className="h-4 w-4 shrink-0" stroke={3} />}
                  {service.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-3.5">
        <Field label="Details (optional)">
          <textarea value={form.details} onChange={set("details")} rows={2} placeholder="A garage full of furniture and a couple appliances..." className={`${inputCls} resize-none`} style={{ fontSize: 16 }} />
        </Field>
      </div>

      <label className="mt-3.5 flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-ink/40 bg-white px-4 py-3 text-sm font-bold text-ink-soft transition-colors hover:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
        <Icon name="camera" className="h-5 w-5 text-green-deep" />
        {photos.length ? `${photos.length} photo${photos.length > 1 ? "s" : ""} added` : "Add Photos (Optional)"}
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => setPhotos(Array.from(e.target.files || []).slice(0, MAX_PHOTOS))} />
      </label>

      {/* Honeypot: off-screen for people, bots fill it */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} /></label>
      </div>

      {error && (
        <p role="alert" className="mt-3.5 rounded-xl border-2 border-ink bg-white px-4 py-3 text-sm font-bold text-ink">
          {error} You can also call <a href={site.phoneHref} className="underline">{site.phone}</a>.
        </p>
      )}

      <button type="submit" disabled={!valid || status === "sending"}
        className="mt-5 w-full rounded-full border-2 border-ink bg-green px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green disabled:opacity-50">
        {status === "sending" ? "Sending..." : "Request A Quote"}
      </button>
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

// Custom city dropdown (no native select). Type to filter, arrow keys and
// Enter to pick, Escape or a click outside to close. "Other" is always last.
function CityPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrap = useRef(null);
  const listRef = useRef(null);

  const q = query.trim().toLowerCase();
  const options = [...CITY_OPTIONS.filter((c) => !q || c.toLowerCase().includes(q)), OTHER];

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function pick(c) {
    onChange(c);
    setQuery("");
    setOpen(false);
  }

  function onKey(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpen(true); else setActive((a) => Math.min(a + 1, options.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open) { e.preventDefault(); pick(options[active]); }
    else if (e.key === "Escape") { setOpen(false); setQuery(""); }
  }

  return (
    <div ref={wrap} className="relative">
      <div className={`flex items-center rounded-xl border-2 bg-white transition-colors focus-within:border-ink ${open ? "border-ink" : "border-ink/25"}`}>
        <svg viewBox="0 0 24 24" className="ml-3 h-4 w-4 shrink-0 text-green-deep" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" strokeLinejoin="round" /><circle cx="12" cy="9.5" r="2.5" /></svg>
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls="city-options"
          aria-label="City"
          value={open ? query : value}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={() => { setOpen(true); setActive(0); }}
          onClick={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder={value || "Choose Your City"}
          autoComplete="off"
          className="w-full bg-transparent px-2.5 py-2.5 text-sm text-ink outline-none focus-visible:outline-none placeholder:text-ink-soft"
          style={{ fontSize: 16, outline: "none" }}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? "Close city list" : "Open city list"}
          onClick={() => setOpen((o) => !o)}
          className="px-3 py-2.5 text-ink"
        >
          <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      {open && (
        <ul
          id="city-options"
          ref={listRef}
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-auto rounded-xl border-2 border-ink bg-white p-1 shadow-[4px_4px_0_0_var(--color-ink)]"
        >
          {options.map((c, i) => {
            const selected = c === value;
            return (
              <li
                key={c}
                data-i={i}
                role="option"
                aria-selected={selected}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => pick(c)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-bold ${
                  i === active ? "bg-green text-ink" : "text-ink"
                } ${c === OTHER ? "mt-1 border-t-2 border-ink/10 pt-2.5" : ""}`}
              >
                {c === OTHER ? "Other (Type Your City Or Zip)" : c}
                {selected && <Icon name="check" className="h-4 w-4" stroke={3} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
