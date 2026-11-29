import { useEffect, useMemo, useRef, useState } from "react";

// Search everything on the site from any page: click Search or press ⌘K / Ctrl+K.
export default function Palette() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement?.tagName || "")) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (!items) {
      const base = document.documentElement.dataset.base || "/";
      fetch(`${base}search.json`).then((r) => r.json()).then(setItems).catch(() => setItems([]));
    }
    setTimeout(() => input.current?.focus(), 0);
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const results = useMemo(() => {
    if (!items) return [];
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hit = items.filter((i) => words.every((w) => i.haystack.includes(w)));
    return (words.length ? hit : items).slice(0, 30);
  }, [items, q]);

  useEffect(() => setSel(0), [q]);

  // A preview copy of the site can live under another folder; data-base says where.
  const link = (href) => {
    const d = document.documentElement.dataset;
    return d.base ? d.base + href.replace(/^\//, "") + (d.indexSuffix || "") : href;
  };
  const go = (r) => { if (r) window.location.href = link(r.href); };
  const onKey = (e) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter") go(results[sel]);
  };

  return (
    <>
      <button className="icon-btn" type="button" onClick={() => setOpen(true)} aria-label="Search the site">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span className="search-label">Search</span>
        <kbd>⌘K</kbd>
      </button>
      {open && (
        <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Search">
            <input
              ref={input} id="palette-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
              placeholder="Search build notes, essays, pages" autoComplete="off" spellCheck="false"
              role="combobox" aria-expanded="true" aria-controls="palette-list"
            />
            <ul id="palette-list" role="listbox">
              {items === null && <li className="empty" style={{ padding: "1rem" }}>Loading</li>}
              {items && results.length === 0 && <li className="empty" style={{ padding: "1rem" }}>Nothing matches “{q}”.</li>}
              {results.map((r, i) => (
                <li key={r.href}>
                  <a href={link(r.href)} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)}>
                    <span className="k">{r.section}{r.date ? ` · ${r.date}` : ""}</span>
                    <span className="t">{r.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="hint"><span>↑ ↓ to move · Enter to open</span><span>Esc to close</span></div>
          </div>
        </div>
      )}
    </>
  );
}
