import { ArrowUpRight } from 'lucide-react';
export function PlayoffFeature() {
  return (
    <a
      href="/playoff-chances"
      className="halftime-feature"
      aria-label="View the playoff draw"
    >
      <div>
        <p>MAC 12 · WEEK 15</p>
        <h2>
          The playoff draw<span>.</span>
        </h2>
        <p className="halftime-feature-copy">
          Alan faces Keenan for a shot at Shane. Jack and Burns play for a place
          against Karl.
        </p>
        <span className="halftime-feature-link">
          See both brackets <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="halftime-feature-clock" aria-hidden="true">
        06<span>/12</span>
        <small>QUALIFIED</small>
      </div>
    </a>
  );
}
