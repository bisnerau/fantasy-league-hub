import { ArrowUpRight } from 'lucide-react';
export function PlayoffFeature() {
  return (
    <a
      href="/playoff-chances"
      className="halftime-feature"
      aria-label="View the playoff draw"
    >
      <div>
        <p>MAC 12 · WEEK 16</p>
        <h2>
          The playoff draw<span>.</span>
        </h2>
        <p className="halftime-feature-copy">
          Shane faces defending champion Alan. Karl gets Jack. The winners meet
          in the MAC 12 final.
        </p>
        <span className="halftime-feature-link">
          See both brackets <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="halftime-feature-clock" aria-hidden="true">
        04<span>/12</span>
        <small>IN CONTENTION</small>
      </div>
    </a>
  );
}
