import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./empty-bag.css";

export function EmptyBag() {
  return (
    <section className="empty-bag" aria-labelledby="empty-bag-title">
      <svg className="empty-bag-art" viewBox="0 0 320 238" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="158" cy="211" rx="101" ry="7" fill="#d7ba98" opacity=".48" />
        <g stroke="#57282a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Slack cords and the folded paper mouth. */}
          <path d="M132 90C125 73 102 34 118 26c14-7 38 31 47 48" strokeWidth="5" />
          <path d="m89 86 20-12 39 5 26-9 45 7-14 20-86 7Z" fill="#754148" />
          <path d="m89 86 22-10 12 10-14 10Z" fill="#d4a67e" />
          <path d="m89 86 24 9 6 95-23-11 4-39Z" fill="#cda17c" />
          <path d="m113 95 33-6 23 1 21-8 29-5-5 51 6 50-9 13-92 8-6-19Z" fill="#f1d7ae" />
          <path d="m115 96 32-5 23 1 22-8 24-5-1 9-26 6-21 7-24-1-27 5Z" fill="#fff0dc" stroke="none" />
          <path d="M136 100c-6-17-22-53-15-63 12-18 44 43 57 54" strokeWidth="5.5" />
          <path d="M136 100c-6-17-22-53-15-63 12-18 44 43 57 54" stroke="#aa7871" strokeWidth="1.6" />
          {/* Creases, little folded arms and scuffed shoes. */}
          <path d="m97 96 9 35-5 29m18 31 13-9m74-9-10 9 17-3" stroke="#ac8264" strokeWidth="1.6" />
          <path d="M115 139c-15-4-21 6-14 10 3 2 7 0 10-2m106-13c14 0 17 10 11 13-4 2-7 0-10-3" fill="#ebcaa5" />
          <path d="M138 195q-2 13-13 11m60-14q4 13 15 13" strokeWidth="4" />
          <path d="M126 202c-8-8-21-4-22 2-1 5 13 8 24 5Zm71-1c8-7 19-5 22 1 1 5-10 9-21 8Z" fill="#790b13" />
          {/* The raised inner brows, downcast eyes and frown make the mood readable at rest. */}
          <path d="M135 127q7 1 12-5m28-3q5 5 12 4" />
          <ellipse cx="144" cy="136" rx="3" ry="5" fill="#57282a" stroke="none" />
          <ellipse cx="180" cy="132" rx="3" ry="5" fill="#57282a" stroke="none" />
          <path d="M154 155q6-9 13-2" />
          <path d="m133 144-2 4m6-5-2 4m48-8-2 4m6-4-2 4" stroke="#bd7574" strokeWidth="1.6" />
          <path className="empty-bag-tear" d="M144 142c-1 5-6 9-5 12 2 5 8 3 8-1 0-3-2-7-3-11Z" fill="#bcdade" strokeWidth="1.6" />
          <path d="m79 74-9-9m16 3-3-10m-9 23-10-4" stroke="#ad8378" strokeWidth="2" />
        </g>
        <image href="/brand/rore-symbol.svg" x="190" y="164" width="13" height="11" opacity=".63" transform="rotate(-5 190 164)" />
      </svg>
      <div>
        <h2 id="empty-bag-title">Your bag is empty.</h2>
        <p>A graphic tee would cheer it up.</p>
        <Link className="drop-button drop-button-primary" href="/products">
          Browse merch <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
