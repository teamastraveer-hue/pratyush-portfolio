import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

export default function Achievements() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeAchievement: AchievementItem | null =
    selectedIndex !== null && ACHIEVEMENTS[selectedIndex]
      ? ACHIEVEMENTS[selectedIndex]
      : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || ACHIEVEMENTS.length === 0) return null;
      return (prev - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || ACHIEVEMENTS.length === 0) return null;
      return (prev + 1) % ACHIEVEMENTS.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft' && ACHIEVEMENTS.length > 1) {
        handlePrev();
      } else if (event.key === 'ArrowRight' && ACHIEVEMENTS.length > 1) {
        handleNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="achievements"
      className="border-t border-[#EFEFF6] bg-[#FAFAFD] py-20 sm:py-24 lg:py-28 dark:border-[#1B1B29] dark:bg-[#0F0F17]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#7050F5] dark:text-[#9B82FF]">
            Certifications &amp; Milestones
          </p>
          <h2 className="font-display mt-2.5 text-balance text-3xl font-bold tracking-tight text-[#292943] sm:text-4xl dark:text-white">
            Achievements
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C5C77] dark:text-[#A4A4BC]">
            Workshops, verified certifications, and learning milestones that
            strengthen my creative and technical workflow.
          </p>
        </div>

        {/* Expandable Certificates & Achievements List */}
        <div className="mt-12 space-y-8">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group overflow-hidden rounded-2xl border border-[#E7E7F1] bg-white p-6 shadow-sm shadow-[#292943]/4 transition-all duration-300 hover:border-[#7050F5]/45 hover:shadow-xl hover:shadow-[#7050F5]/8 sm:p-8 dark:border-[#222233] dark:bg-[#14141E] dark:shadow-none dark:hover:border-[#8C70FF]/50 dark:hover:shadow-black/40"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Prominent Certificate Preview */}
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`View ${item.title} certificate in full size`}
                    className="group/img relative block w-full overflow-hidden rounded-xl border border-[#EAEAF2] bg-[#F6F6FA] text-left shadow-md shadow-[#292943]/6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7050F5]/45 hover:shadow-lg focus-visible:outline-none dark:border-[#262638] dark:bg-[#0D0D14] dark:shadow-black/40 dark:hover:border-[#8C70FF]/55"
                  >
                    {!failedImages[item.id] ? (
                      <img
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.organization} Certificate`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(item.id)}
                        className="block h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[16/11] w-full flex-col items-center justify-center p-8 text-center">
                        <Award className="mb-3 h-10 w-10 text-[#7050F5]" />
                        <span className="font-display text-base font-semibold text-[#292943] dark:text-white">
                          {item.title}
                        </span>
                        <span className="mt-1 text-xs text-[#6A6A84] dark:text-[#9898B0]">
                          {item.organization}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/35 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#292943] shadow-md dark:bg-[#14141E]/95 dark:text-white">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </div>

                {/* Certificate Details */}
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#7050F5] dark:text-[#9B82FF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.organization}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#C6C6D8] dark:text-[#3A3A52]"
                    >
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#5C5C77] dark:text-[#A4A4BC]">
                      <Calendar className="h-3.5 w-3.5 text-[#7050F5] dark:text-[#9B82FF]" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-balance text-2xl font-extrabold tracking-tight text-[#292943] sm:text-3xl dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.75] text-[#54546E] sm:text-base dark:text-[#B4B4C9]">
                    {item.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#7050F5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#7050F5]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5E3EE0] hover:shadow-md hover:shadow-[#7050F5]/30"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                      View Certificate
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeAchievement && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeAchievement.title} certificate preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#11111A] text-white shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <h3 className="font-display truncate text-base font-bold text-white sm:text-lg">
                    {activeAchievement.title}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[#A4A4BC]">
                    {activeAchievement.organization}{' '}
                    <span aria-hidden="true">·</span> {activeAchievement.date}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {ACHIEVEMENTS.length > 1 && (
                    <span className="tabular-nums text-xs font-medium text-[#A4A4BC]">
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(ACHIEVEMENTS.length).padStart(2, '0')}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close certificate preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-white transition-colors hover:bg-white/15"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#08080D] p-4 sm:p-8">
                {!failedImages[activeAchievement.id] ? (
                  <img
                    src={activeAchievement.imageUrl}
                    alt={`${activeAchievement.title} — ${activeAchievement.organization} Certificate`}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                  />
                ) : (
                  <div className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-xl border border-white/10 bg-[#14141E] p-6 text-center">
                    <Award className="mb-2 h-10 w-10 text-[#7050F5]" />
                    <span className="text-sm font-medium text-white">
                      {activeAchievement.title}
                    </span>
                  </div>
                )}

                {ACHIEVEMENTS.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous certificate"
                      className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-[#7050F5] hover:bg-[#7050F5] sm:left-5"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next certificate"
                      className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-[#7050F5] hover:bg-[#7050F5] sm:right-5"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Footer Description */}
              <div className="border-t border-white/10 px-5 py-3.5 sm:px-6">
                <p className="text-sm leading-relaxed text-[#C4C4D8]">
                  {activeAchievement.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
