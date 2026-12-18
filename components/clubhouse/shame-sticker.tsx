import { ArrowRight, Ship, Skull } from 'lucide-react';
import { TearReveal } from '@/components/effects/tear-reveal';
import { activeForfeit } from '@/lib/data/wall-of-shame';

/** The current wooden spoon, under a sticker you peel back. */
export function ShameSticker() {
  return (
    <section aria-labelledby="shame-title" className="shame-tile">
      <h2 id="shame-title" className="sr-only">
        Wall of Shame: the {activeForfeit.year} wooden spoon
      </h2>
      <TearReveal
        variant="sticker"
        className="flex-1"
        cover={
          <span className="shame-sticker">
            <Skull className="size-7" aria-hidden="true" />
            <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.14em]">
              Wooden spoon
            </span>
            <span className="block font-heading text-3xl font-black leading-none">
              {activeForfeit.year}
            </span>
            <span className="mt-3 block text-[11px] text-muted-foreground">
              Peel to reveal ←
            </span>
          </span>
        }
      >
        <div className="flex h-full flex-col">
          <Ship className="mb-3 size-8 text-primary" aria-hidden="true" />
          <p className="font-bold leading-tight">{activeForfeit.loser}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {activeForfeit.title}
          </p>
          <a
            href="/wall-of-shame"
            className="clubhouse-text-link mt-auto min-h-11 text-xs"
          >
            See the forfeit <ArrowRight className="size-3.5" />
          </a>
        </div>
      </TearReveal>
    </section>
  );
}
