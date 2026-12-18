import Image from '@/components/ui/image';
import { HoverCard, HoverCardTrigger } from '@/components/ui/hover-card';
import { Badge } from '@/components/ui/badge';
import { Anime } from '@/shared/types/anime';
import Link from 'next/link';
import { Play } from 'lucide-react';

import AnimeHoverCard from './anime-hover-card';

const MEDIA_URL = process.env.NEXT_PUBLIC_MEDIA_URL!;

interface Props {
  anime: Anime;
}

const AnimeCard = ({ anime }: Props) => {
  const poster = anime.poster?.optimized?.src ?? anime.poster?.src;
  const title = anime.name?.main ?? 'Постер';

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={320}
        closeDelay={100}
        render={<Link href={`/anime/${anime.alias}`} />}
      >
        <div className="group relative flex flex-col">
          <div className="relative aspect-2/3 w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-card shadow-[0_12px_35px_-22px_rgba(0,0,0,.8)] transition-[border-color,box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:border-primary/35 group-hover:shadow-[0_22px_55px_-24px_rgba(0,0,0,.9)]">
            <div className="absolute inset-0">
              <Image
                src={`${MEDIA_URL}${poster}`}
                alt={title}
                fill
                quality={75}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 15vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex size-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
            >
              <Play className="ml-0.5 size-4 fill-current" />
            </span>

            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-2">
              {anime.is_in_production ? (
                <Badge
                  variant="secondary"
                  className="h-6 gap-1.5 rounded-full border border-primary/20 bg-black/60 px-2.5 text-[9px] font-bold uppercase tracking-wider text-primary backdrop-blur-md"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                  Онгоинг
                </Badge>
              ) : (
                <span />
              )}

              <div className="hidden items-center gap-1 sm:flex">
                {anime.type?.description && (
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-md border-white/10 bg-black/55 px-2 text-[10px] font-medium text-white/90 backdrop-blur-md"
                  >
                    {anime.type.description}
                  </Badge>
                )}

                {anime.age_rating?.label && (
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-md border-white/10 bg-black/55 px-2 text-[10px] font-medium text-white/90 backdrop-blur-md"
                  >
                    {anime.age_rating.label}
                  </Badge>
                )}
              </div>
            </div>

            {anime.latest_episode && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-center p-3 opacity-100 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md">
                  <Play className="h-2.5 w-2.5 fill-white" />
                  {anime.latest_episode.ordinal} эп.
                </span>
              </div>
            )}
          </div>

          <h3 className="mt-3 line-clamp-2 px-0.5 font-serif text-sm font-semibold leading-snug text-foreground/90 transition-colors duration-300 group-hover:text-primary">
            {title}
          </h3>
        </div>
      </HoverCardTrigger>

      <AnimeHoverCard anime={anime} />
    </HoverCard>
  );
};

export default AnimeCard;
