'use client';

import { useId, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimeCard } from '@/components/anime-card';
import { Anime } from '@/shared/types/anime';
import Link from 'next/link';

interface LatestProps {
  animeList: Anime[];
}

const Latest = ({ animeList }: LatestProps) => {
  const railId = useId();
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    rail.scrollBy({ left: direction * rail.clientWidth * 0.85, behavior });
  };

  return (
    <section className="px-4 py-10 md:py-16">
      <div className="container mx-auto">
        <div className="mb-7 flex items-end justify-between md:mb-9">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
              Подборка KAIRO
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground md:text-4xl">
              Последние обновления
            </h2>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              aria-label="Прокрутить последние аниме назад"
              aria-controls={railId}
              onClick={() => scrollRail(-1)}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Прокрутить последние аниме вперёд"
              aria-controls={railId}
              onClick={() => scrollRail(1)}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground/75 transition-all duration-200 hover:border-primary/40 hover:text-primary"
            >
              Смотреть все
            </Link>
          </div>
        </div>
        <div
          id={railId}
          ref={railRef}
          aria-label="Последние аниме"
          className="anime-rail grid snap-x snap-mandatory grid-flow-col auto-cols-[42%] gap-3 overflow-x-auto scroll-smooth pb-5 sm:auto-cols-[25%] md:gap-4 lg:auto-cols-[17%] xl:auto-cols-[14%]"
          role="region"
          tabIndex={0}
        >
          {animeList.map((anime) => (
            <div className="min-w-0 snap-start" key={anime.id}>
              <AnimeCard anime={anime} />
            </div>
          ))}
        </div>
        <Link
          href="/catalog"
          className="mt-5 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-card py-3 text-sm font-semibold text-foreground/75 transition-all duration-200 hover:border-primary/40 hover:text-primary md:hidden"
        >
          Смотреть все
        </Link>
      </div>
    </section>
  );
};

export default Latest;
