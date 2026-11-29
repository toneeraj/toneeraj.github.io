import { useEffect, useMemo, useState } from "react";

// The list on a section page: filter by facet (for example a pillar) and search.
// The page is complete without JavaScript; this only narrows the list.
export default function PostExplorer({ posts, facets = [], facetLabel = "Filter" }) {
  const [facet, setFacet] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get(facetLabel.toLowerCase());
    if (f && facets.some((x) => x.name === f)) setFacet(f);
  }, []);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => (!facet || p.facet === facet) && words.every((w) => p.haystack.includes(w)));
  }, [posts, facet, q]);

  const gloss = facets.find((f) => f.name === facet)?.gloss;

  return (
    <div className="explorer">
      <div className="filters">
        <input
          className="search" id="section-q" type="search" placeholder={`Search ${posts.length} posts`} value={q}
          onChange={(e) => setQ(e.target.value)} aria-label="Search this section" autoComplete="off"
        />
      </div>
      {facets.length > 0 && (
        <div className="filters" role="group" aria-label={facetLabel}>
          <button type="button" className="facet-btn" aria-pressed={!facet} onClick={() => setFacet("")}>
            All <span className="n">{posts.length}</span>
          </button>
          {facets.map((f) => (
            <button key={f.name} type="button" className="facet-btn" aria-pressed={facet === f.name}
              onClick={() => setFacet(facet === f.name ? "" : f.name)} title={f.name}>
              {f.short} <span className="n">{f.count}</span>
            </button>
          ))}
        </div>
      )}
      {gloss && <p className="facet-gloss"><strong>{facet}.</strong> {gloss}</p>}
      {shown.length === 0 ? (
        <p className="empty">Nothing here matches that. <button type="button" onClick={() => { setQ(""); setFacet(""); }}>Clear the filters</button></p>
      ) : (
        <ul className="post-list">
          {shown.map((p) => (
            <li key={p.href}>
              <a href={p.href}>
                <span className="d">{p.dateLabel}</span>
                <span className="t">{p.title}</span>
                {p.standfirst && <span className="s">{p.standfirst}</span>}
                {p.facet && <span className="f"><span className="chip">{p.facet}</span></span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
