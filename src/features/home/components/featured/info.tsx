import { Anime } from '@/shared/types/anime';
import Link from 'next/link';
import { Play, Info as InfoIcon } from 'lucide-react';
import Badges from './badges';
import Stats from './stats';

interface Props {
  release: Anime;
  description: string;
}

function Info({ release, description }: Props) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-4 animate-[hero-copy-in_700ms_cubic-bezier(.16,1,.3,1)_both] md:items-start md:gap-6">
      <div className="min-w-0">
        <p className="mb-3 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-primary md:justify-start">
          <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          Новая глава начинается здесь
        </p>
        <h2 className="line-clamp-3 font-serif text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-foreground text-balance sm:text-5xl lg:max-w-3xl lg:text-6xl xl:text-7xl">
          {release.name.main}
        </h2>

        {release.name.english && (
          <p className="mt-2 line-clamp-1 text-sm font-medium text-muted-foreground sm:text-base">
            {release.name.english}
          </p>
        )}
      </div>

      <Badges release={release} />

      <p className="line-clamp-2 max-w-2xl text-pretty text-sm leading-relaxed text-foreground/70 sm:line-clamp-3 sm:text-base">
        {description}
      </p>

      <Stats release={release} />

      <div className="flex w-full items-center justify-center gap-3 md:justify-start">
        <Link
          href={`/anime/${release.alias}`}
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_8px_30px_-10px_var(--primary)] transition-[background-color,transform,box-shadow] duration-200 hover:shadow-[0_12px_40px_-10px_var(--primary)] active:scale-[0.98] sm:flex-none sm:px-9"
        >
          <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
          Смотреть
        </Link>

        <Link
          href={`/anime/${release.alias}`}
          aria-label="Подробнее о релизе"
          className="glass inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-foreground/85 transition-[border-color,color,transform] duration-200 hover:border-primary/40 hover:text-foreground active:scale-[0.98] sm:px-7"
        >
          <InfoIcon className="h-4 w-4" />
          <span className="max-sm:hidden">Подробнее</span>
        </Link>
      </div>
    </div>
  );
}

export default Info;
