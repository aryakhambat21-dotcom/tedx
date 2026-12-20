import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { EVENT_CONFIG, type RecapVideoItem } from '../config/event';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

function YouTubeThumbnail({
  videoId,
  alt,
  className,
}: {
  videoId: string;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    // YouTube returns a 120x90 grey placeholder when maxresdefault is unavailable
    if (
      e.currentTarget.naturalWidth <= 120 &&
      !src.endsWith('/hqdefault.jpg')
    ) {
      setSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
    }
  };

  const handleError = () => {
    if (!src.endsWith('/hqdefault.jpg')) {
      setSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={handleLoad}
      onError={handleError}
      className={className}
    />
  );
}

export function ReliveMoments() {
  const { heading, eyebrow, intro, videos } = EVENT_CONFIG.recapVideo;
  const [activeVideo, setActiveVideo] = useState<RecapVideoItem>(videos[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSelectVideo = (video: RecapVideoItem, autoPlay = false) => {
    setActiveVideo(video);
    setIsPlaying(autoPlay);
  };

  const embedUrl = `https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <section
      id="relive"
      aria-labelledby="relive-heading"
      className="relative overflow-hidden border-t border-[#E8E1DC]/10 bg-[#080808] py-28 sm:py-32 lg:py-40"
    >
      {/* Volumetric red halo centered behind the cinematic stage frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[600px] w-[82vw] max-w-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[165px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(142, 23, 39, 0.24) 0%, rgba(214, 91, 53, 0.08) 46%, rgba(8, 8, 8, 0) 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 0.9, ease: EASE_CINEMA }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-[#C51E27]/85 sm:w-12"
            />
            <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.34em] text-[#D65B35]/90">
              {eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-[#C51E27]/85 sm:w-12"
            />
          </div>

          <h2
            id="relive-heading"
            className="font-serif text-[clamp(2.7rem,6vw,5rem)] font-light uppercase leading-[0.96] tracking-[0.06em] text-[#E8E1DC]"
          >
            {heading}
          </h2>

          <p className="mx-auto mt-5 max-w-[58ch] text-sm leading-[1.82] text-[#E8E1DC]/66 sm:text-[15.5px]">
            {intro}
          </p>
        </motion.div>

        {/* Featured 16:9 Stage Player */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.95, delay: 0.08, ease: EASE_CINEMA }}
          className="relative mx-auto mt-14 max-w-[1060px] sm:mt-16"
        >
          {/* Architectural Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l border-t border-[#C51E27]/65 sm:-left-3.5 sm:-top-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r border-t border-[#C51E27]/65 sm:-right-3.5 sm:-top-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b border-l border-[#C51E27]/65 sm:-bottom-3.5 sm:-left-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b border-r border-[#C51E27]/65 sm:-bottom-3.5 sm:-right-3.5"
          />

          <div className="relative aspect-video w-full overflow-hidden border border-[#E8E1DC]/14 bg-[#0B0809] shadow-[0_38px_100px_-30px_rgba(0,0,0,0.95)]">
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.iframe
                  key={`iframe-${activeVideo.youtubeId}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  src={embedUrl}
                  title={`${activeVideo.title} — ${activeVideo.speaker} | TEDxKKWIEER`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <motion.button
                  key={`thumb-${activeVideo.youtubeId}`}
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_CINEMA }}
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Play ${activeVideo.title} by ${activeVideo.speaker}`}
                  className="group relative block h-full w-full cursor-pointer text-left"
                >
                  <YouTubeThumbnail
                    videoId={activeVideo.youtubeId}
                    alt={`${activeVideo.title} — ${activeVideo.speaker}`}
                    className="h-full w-full object-cover brightness-[0.92] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
                  />

                  {/* Cinematic dark edge scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,8,8,0.28) 0%, rgba(8,8,8,0.08) 40%, rgba(8,8,8,0.88) 100%)',
                    }}
                  />

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E1DC]/45 bg-[#080808]/68 text-[#E8E1DC] backdrop-blur-sm transition-all duration-500 group-hover:scale-108 group-hover:border-[#C51E27] group-hover:bg-[#C51E27]/88 group-hover:shadow-[0_0_52px_-8px_rgba(197,30,39,0.75)] sm:h-20 sm:w-20">
                      <Play
                        className="ml-0.5 h-6 w-6 fill-[#E8E1DC] text-[#E8E1DC] sm:h-7 sm:w-7"
                        strokeWidth={1.2}
                      />
                    </span>
                  </div>

                  {/* Lower overlay metadata */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                    <div>
                      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#D65B35]">
                        {activeVideo.speaker}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-normal tracking-[0.02em] text-[#E8E1DC] sm:text-3xl">
                        {activeVideo.title}
                      </h3>
                    </div>
                    <span className="hidden shrink-0 border border-[#E8E1DC]/20 bg-[#080808]/70 px-3 py-1.5 font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#E8E1DC]/82 backdrop-blur-sm sm:inline-block">
                      Play Talk
                    </span>
                  </div>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Direct external YouTube bar under featured player */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8E1DC]/48">
              Now Selected ·{' '}
              <span className="text-[#E8E1DC]/80">{activeVideo.speaker}</span>
            </p>
            <a
              href={activeVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#D65B35]/90 transition-colors hover:text-[#E8E1DC]"
            >
              <span>Watch on YouTube</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.7}
              />
            </a>
          </div>
        </motion.div>

        {/* Three Video Thumbnail Cards */}
        <div className="mx-auto mt-12 grid max-w-[1060px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => {
            const isSelected = video.id === activeVideo.id;
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.08,
                  ease: EASE_CINEMA,
                }}
                className={`group flex h-full flex-col overflow-hidden border bg-[#0B0909] transition-all duration-400 ${
                  isSelected
                    ? 'border-[#C51E27]/75 shadow-[0_16px_44px_-22px_rgba(197,30,39,0.65)]'
                    : 'border-[#E8E1DC]/12 hover:border-[#D65B35]/55'
                }`}
              >
                {/* Clickable Thumbnail */}
                <button
                  type="button"
                  onClick={() => handleSelectVideo(video, true)}
                  aria-label={`Play ${video.title} by ${video.speaker}`}
                  className="relative aspect-video w-full overflow-hidden border-b border-[#E8E1DC]/10 bg-[#080808] cursor-pointer"
                >
                  <YouTubeThumbnail
                    videoId={video.youtubeId}
                    alt={`${video.title} thumbnail`}
                    className={`h-full w-full object-cover transition-all duration-600 ease-out group-hover:scale-[1.05] ${
                      isSelected
                        ? 'brightness-100'
                        : 'brightness-[0.9] group-hover:brightness-100'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-[#080808]/25"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-3 border border-[#E8E1DC]/15 bg-[#080808]/72 px-2 py-0.5 font-sans text-[9px] font-medium tracking-[0.22em] text-[#E8E1DC]/78 backdrop-blur-sm"
                  >
                    {indexLabel}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 ${
                        isSelected
                          ? 'border-[#C51E27] bg-[#C51E27]/85 text-[#E8E1DC]'
                          : 'border-[#E8E1DC]/40 bg-[#080808]/70 text-[#E8E1DC] group-hover:border-[#C51E27] group-hover:bg-[#C51E27]/82'
                      }`}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.2} />
                    </span>
                  </span>
                </button>

                {/* Card Copy + Direct YouTube Link */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#D65B35]/90">
                    {video.speaker}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.32rem] font-normal leading-snug tracking-[0.015em] text-[#E8E1DC]">
                    {video.title}
                  </h3>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between border-t border-[#E8E1DC]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => handleSelectVideo(video, true)}
                        className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8E1DC]/62 transition-colors hover:text-[#E8E1DC] cursor-pointer"
                      >
                        {isSelected && isPlaying ? 'Playing' : 'Preview Here'}
                      </button>

                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D65B35] transition-colors hover:text-[#E8E1DC]"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          strokeWidth={1.7}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
