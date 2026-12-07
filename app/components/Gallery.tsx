'use client';

import { useState } from 'react';
import type { GalleryItem } from '../site-config';

export function Gallery({ items }: { items: GalleryItem[] }) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? items.filter((i) => i.category === active) : items;

  return (
    <div>
      {categories.length > 1 ? (
        <div className="chips" role="group" aria-label="Szűrés a munkák között">
          <button type="button" className="chip" aria-pressed={active === null} onClick={() => setActive(null)}>
            Mind
          </button>
          {categories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={active === c} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>
      ) : null}
      <ul className="gallery">
        {shown.map((item) => (
          <li key={item.src} className="tile">
            <img src={item.src} alt={item.alt} loading="lazy" />
            {item.caption ? <span className="caption">{item.caption}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
