import { useEffect, useState } from 'react';
import { ListOrdered, Share2, Star } from 'lucide-react';
import { Balloon, Eyebrow, PhoneShot, Reveal } from './ui';

const STEPS = [
  {
    icon: Star,
    title: 'Rate',
    text: 'Give any track a score, down to the half star. Tag its vibes and drop a few words. Every rating lands in your musical diary.',
    image: '/home/screen-03.png',
    alt: 'Rating screen of a track in Auralys',
  },
  {
    icon: ListOrdered,
    title: 'Rank',
    text: 'Build your Top Auralys, pin your badges and watch your profile turn into a portrait of your taste.',
    image: '/home/screen-06.png',
    alt: 'Auralys profile with a personal top',
  },
  {
    icon: Share2,
    title: 'Share',
    text: 'Recommend songs to friends, see what they shared and discover music through people, not cold algorithms.',
    image: '/home/screen-01.png',
    alt: 'Auralys home feed with songs shared by friends',
  },
];

const STEP_DURATION = 6000;

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_DURATION);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <section id="how-it-works" className="relative bg-[#F6F3FF] px-5 py-24 text-[#2A1352] sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow tone="dark">How it works</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Three moves.
              <br />
              <span className="text-[#7D64C0]">One music identity.</span>
            </h2>
          </Reveal>

          <div className="mt-12 flex flex-col gap-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {STEPS.map((step, i) => {
              const isActive = i === active;
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 100}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={`relative w-full overflow-hidden rounded-3xl border p-6 text-left transition-all duration-500 ${
                      isActive
                        ? 'border-[#7B3FE4]/20 bg-white shadow-[0_20px_50px_rgba(103,56,170,0.12)]'
                        : 'border-transparent bg-transparent hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                          isActive ? 'bg-[#7B3FE4] text-white' : 'bg-[#EAE3FF] text-[#7B3FE4]'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs font-bold tabular-nums text-[#7D64C0]">0{i + 1}</span>
                          <h3 className="text-2xl font-extrabold tracking-tight">{step.title}</h3>
                        </div>
                        <p
                          className={`grid transition-all duration-500 ${
                            isActive ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <span className="overflow-hidden leading-relaxed text-[#2A1352]/70">{step.text}</span>
                        </p>
                      </div>
                    </div>
                    {isActive && (
                      <span
                        key={`${active}-${paused}`}
                        className="absolute bottom-0 left-0 h-1 bg-[#7B3FE4]/70"
                        style={{
                          width: paused ? '100%' : undefined,
                          animation: paused ? 'none' : `home-progress ${STEP_DURATION}ms linear forwards`,
                        }}
                      />
                    )}
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Phone */}
        <Reveal className="relative mx-auto flex h-[520px] w-full max-w-[460px] items-center justify-center sm:h-[640px]">
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-[#A1A3F4] to-[#6738AA]" />
          <Balloon className="absolute right-6 top-6 h-16 w-16 text-white/25" />
          <Balloon className="absolute bottom-12 left-4 h-10 w-10 text-white/20" />
          {STEPS.map((step, i) => (
            <PhoneShot
              key={step.image}
              src={step.image}
              alt={step.alt}
              className={`absolute w-[64%] transition-all duration-700 ease-out ${
                i === active ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-6 scale-95 opacity-0'
              }`}
            />
          ))}
        </Reveal>
      </div>

      <style>{`@keyframes home-progress { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  );
}
