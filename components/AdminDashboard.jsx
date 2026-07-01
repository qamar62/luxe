"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  Check,
  LogOut,
  ExternalLink,
  Loader2,
  EyeOff,
} from "lucide-react";

// Shared upload helper — sends a file to the API and returns its public URL.
async function uploadImage(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.url;
}

// Simple image-only slot (hero, about, categories).
function ImageSlot({ label, sublabel, url, onUpload }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      onUpload(await uploadImage(file));
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-gold/15 bg-white p-4">
      <div className="mb-3 aspect-[4/5] overflow-hidden rounded-xl bg-blush-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={label} className="h-full w-full object-cover" />
      </div>
      <p className="font-serif text-sm font-semibold text-charcoal">{label}</p>
      {sublabel && <p className="text-xs text-charcoal/50">{sublabel}</p>}
      <UploadButton busy={busy} onFile={handleFile} />
      {err && <p className="mt-2 text-xs text-blush-500">{err}</p>}
    </div>
  );
}

// Full product editor: image + title, price, detail, badge, availability.
function ProductEditor({ product, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const available = product.available !== false;

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      onChange({ img: await uploadImage(file) });
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className={`rounded-2xl border bg-white p-4 transition ${
        available ? "border-gold/15" : "border-charcoal/10 opacity-70"
      }`}
    >
      <div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-xl bg-blush-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {!available && (
          <div className="absolute inset-0 flex items-center justify-center bg-charcoal/45">
            <span className="flex items-center gap-1.5 rounded-full bg-ivory/90 px-3 py-1 text-xs font-medium text-charcoal">
              <EyeOff size={13} /> Hidden
            </span>
          </div>
        )}
      </div>

      <UploadButton busy={busy} onFile={handleFile} />
      {err && <p className="mt-2 text-xs text-blush-500">{err}</p>}

      <div className="mt-3 space-y-2">
        <Field
          label="Title"
          value={product.name}
          onChange={(v) => onChange({ name: v })}
        />
        <div className="flex gap-2">
          <Field
            label="Price"
            value={product.price}
            onChange={(v) => onChange({ price: v })}
          />
          <Field
            label="Badge"
            value={product.tag}
            onChange={(v) => onChange({ tag: v })}
          />
        </div>
        <Field
          label="Detail"
          value={product.detail}
          onChange={(v) => onChange({ detail: v })}
        />
      </div>

      <label className="mt-3 flex cursor-pointer items-center gap-2 rounded-lg bg-blush-50 px-3 py-2 text-sm text-charcoal">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => onChange({ available: e.target.checked })}
          className="h-4 w-4 accent-[#c9a24b]"
        />
        Show on website
      </label>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <label className="block w-full">
      <span className="text-[11px] uppercase tracking-wide text-charcoal/45">
        {label}
      </span>
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-0.5 w-full rounded-lg border border-gold/25 bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
      />
    </label>
  );
}

function UploadButton({ busy, onFile }) {
  return (
    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/40 px-3 py-2 text-xs font-medium text-gold-dark transition hover:bg-blush-100">
      {busy ? (
        <>
          <Loader2 size={14} className="animate-spin" /> Uploading…
        </>
      ) : (
        <>
          <Upload size={14} /> Change image
        </>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={onFile}
        disabled={busy}
        className="hidden"
      />
    </label>
  );
}

export default function AdminDashboard({ initialContent }) {
  const router = useRouter();
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function markDirty() {
    setSaved(false);
    setError("");
  }

  function setHero(url) {
    markDirty();
    setContent((c) => ({ ...c, hero: { ...c.hero, image: url } }));
  }
  function setAbout(url) {
    markDirty();
    setContent((c) => ({ ...c, about: { ...c.about, image: url } }));
  }
  function setCategory(i, url) {
    markDirty();
    setContent((c) => ({
      ...c,
      categories: c.categories.map((x, idx) =>
        idx === i ? { ...x, img: url } : x
      ),
    }));
  }
  function updateProduct(i, patch) {
    markDirty();
    setContent((c) => ({
      ...c,
      products: c.products.map((x, idx) =>
        idx === i ? { ...x, ...patch } : x
      ),
    }));
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setSaved(true);
      router.refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const hiddenCount = content.products.filter(
    (p) => p.available === false
  ).length;

  return (
    <div className="min-h-screen bg-blush-50">
      <header className="sticky top-0 z-10 border-b border-gold/15 bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="font-serif text-lg font-semibold text-charcoal">
              Luxe <span className="text-gold-gradient">By Rahmah</span>
            </p>
            <p className="text-xs uppercase tracking-widest text-rose-deep">
              Store manager
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-gold/30 px-4 py-2 text-sm text-charcoal/70 transition hover:bg-blush-100"
            >
              <ExternalLink size={15} /> View site
            </a>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-full border border-gold/30 px-4 py-2 text-sm text-charcoal/70 transition hover:bg-blush-100"
            >
              <LogOut size={15} /> Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <p className="mb-6 max-w-2xl text-sm text-charcoal/60">
          Edit photos and text below, then press{" "}
          <span className="font-medium text-charcoal">Save changes</span>. Turn
          off <span className="font-medium text-charcoal">Show on website</span>{" "}
          to hide a suit that is sold out. Refresh the homepage to see updates.
        </p>

        <Section title="Featured collection (suits)">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.products.map((p, i) => (
              <ProductEditor
                key={i}
                product={p}
                onChange={(patch) => updateProduct(i, patch)}
              />
            ))}
          </div>
          {hiddenCount > 0 && (
            <p className="mt-3 text-xs text-charcoal/50">
              {hiddenCount} suit{hiddenCount > 1 ? "s" : ""} hidden from the
              website.
            </p>
          )}
        </Section>

        <Section title="Hero banner">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <ImageSlot
              label="Main hero image"
              url={content.hero.image}
              onUpload={setHero}
            />
          </div>
        </Section>

        <Section title="Categories">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {content.categories.map((c, i) => (
              <ImageSlot
                key={i}
                label={c.name}
                sublabel={c.desc}
                url={c.img}
                onUpload={(url) => setCategory(i, url)}
              />
            ))}
          </div>
        </Section>

        <Section title="About section">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <ImageSlot
              label="Brand story image"
              url={content.about.image}
              onUpload={setAbout}
            />
          </div>
        </Section>
      </main>

      <div className="sticky bottom-0 border-t border-gold/15 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <p className="text-sm">
            {error ? (
              <span className="text-blush-500">{error}</span>
            ) : saved ? (
              <span className="flex items-center gap-1.5 text-green-700">
                <Check size={16} /> Saved. Refresh your homepage to see updates.
              </span>
            ) : (
              <span className="text-charcoal/50">Unsaved changes</span>
            )}
          </p>
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-dark to-gold px-7 py-3 text-sm font-medium text-ivory transition hover:scale-[1.02] disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Saving…
              </>
            ) : (
              "Save changes"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 font-serif text-lg font-semibold text-charcoal">
        {title}
      </h2>
      {children}
    </section>
  );
}
