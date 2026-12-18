'use client';

import Image from '@/components/ui/image';
import { Promotion } from '@/features/home/types/promotion';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import Controls from './components/featured/controls';
import Info from './components/featured/info';
import Slide from './components/featured/slide';

const AUTOPLAY_DELAY = 7000;

interface FeaturedProps {
  promotions: Promotion[];
}

const Featured = ({ promotions }: FeaturedProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const autoplay = useRef(
    Autoplay({
      delay: AUTOPLAY_DELAY,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', duration: 28 }, [
    autoplay.current,
    Fade(),
  ]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    const onPlay = () => setIsPlaying(true);
    const onStop = () => setIsPlaying(false);

    emblaApi.on('select', onSelect);
    emblaApi.on('autoplay:play', onPlay);
    emblaApi.on('autoplay:stop', onStop);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('autoplay:play', onPlay);
      emblaApi.off('autoplay:stop', onStop);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
    autoplay.current?.reset();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
    autoplay.current?.reset();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (i: number) => {
      emblaApi?.scrollTo(i);
      autoplay.current?.reset();
    },
    [emblaApi],
  );

  const toggleAutoplay = useCallback(() => {
    const plugin = autoplay.current;
    if (!plugin) return;
    plugin.isPlaying() ? plugin.stop() : plugin.play();
  }, []);

  if (!promotions.length) return null;

  const current = promotions[selectedIndex];

  return (
    <section
      className="relative h-dvh min-h-[720px] w-full overflow-hidden embla sm:min-h-[780px]"
      aria-roledescription="carousel"
      aria-label="Рекомендуемые релизы"
    >
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'linear-gradient(to top, transparent 0%, black 55%)',
          WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 55%)',
        }}
      >
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container">
            {promotions.map((promo, i) => (
              <Slide key={promo.id} promo={promo} priority={i === 0} />
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/55 via-background/15 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[78%] bg-linear-to-t from-background via-background/85 to-transparent md:h-[68%]" />

      <div className="absolute inset-0 z-10 flex items-end pb-24 sm:pb-28 md:items-center md:pb-0">
        <div className="container mx-auto px-4 sm:px-6">
          <div
            key={selectedIndex}
            className="grid items-center gap-8 text-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 lg:text-left xl:grid-cols-[minmax(0,1fr)_360px]"
          >
            <Info release={current.release} description={current.description} />

            {current.release.poster?.optimized?.src && (
              <div className="relative mx-auto hidden aspect-[3/4] w-full max-w-[330px] animate-[hero-poster-in_850ms_cubic-bezier(.16,1,.3,1)_both] lg:block xl:max-w-[360px]">
                <div className="absolute -inset-8 rounded-[2rem] border border-white/[0.08]" />
                <div className="absolute -inset-4 rounded-[1.75rem] border border-white/[0.08]" />
                <div className="absolute inset-0 rotate-[3deg] overflow-hidden rounded-2xl border border-white/15 bg-card shadow-[0_36px_100px_-30px_rgba(0,0,0,.9)] transition-transform duration-700 hover:rotate-0">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${current.release.poster.optimized.src}`}
                    alt={`${current.release.name.main} — постер`}
                    fill
                    quality={85}
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 1280px) 320px, 360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/30 to-transparent px-5 pb-5 pt-20 text-left">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                      Выбор KAIRO
                    </p>
                    <p className="mt-2 line-clamp-1 font-serif text-xl font-bold text-white">
                      {current.release.name.main}
                    </p>
                  </div>
                </div>
                <div className="absolute -right-6 top-8 rounded-xl border border-white/10 bg-card/90 px-4 py-3 text-left shadow-xl backdrop-blur-xl">
                  <p className="font-serif text-lg font-bold text-primary">
                    {current.release.year}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    Смотреть сейчас
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Controls
        count={promotions.length}
        selectedIndex={selectedIndex}
        autoplayDelay={AUTOPLAY_DELAY}
        isPlaying={isPlaying}
        onDotClick={scrollTo}
        onPrev={scrollPrev}
        onNext={scrollNext}
        onToggleAutoplay={toggleAutoplay}
      />
    </section>
  );
};

export default Featured;
