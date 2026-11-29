import { ArrowRight, Flame, Sparkles, Star } from 'lucide-react';
import { APP_URL } from './links';
import { Equalizer, PhoneShot } from './ui';

const AVATARS = ['inesnic', 'clarisse', 'helixio', 'nanapct', 'lucas_mlvrt'];

export default function Hero({ onWaitlistOpen }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#A1A3F4] via-[#7D64C0] to-[#4B1F8F] text-white">
      {/* Organic light shapes */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-white/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[520px] w-[520px] rounded-full bg-[#2A1352]/40 blur-[120px]" />
      <svg
        className="pointer-events-none absolute inset-x-0 top-24 w-full opacity-[0.12]"
        viewBox="0 0 1440 400"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 220 C 240 120, 480 320, 720 220 S 1200 120, 1440 220" stroke="white" strokeWidth="2" />
        <path d="M0 260 C 240 160, 480 360, 720 260 S 1200 160, 1440 260" stroke="white" strokeWidth="2" />
        <path d="M0 300 C 240 200, 480 400, 720 300 S 1200 200, 1440 300" stroke="white" strokeWidth="2" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-32 pt-32 sm:px-6 sm:pt-40 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-40 lg:pt-44">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <a
            href="/reviews"
            className="home-pop mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/90 backdrop-blur-md transition hover:bg-white/20 sm:text-sm"
          >
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#6738AA]">20,000+</span>
            music lovers already on Auralys
            <ArrowRight size={14} className="opacity-70" />
          </a>

          <h1 className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
            THE platform to rate, rank &amp;{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-white to-[#E4DCFF] bg-clip-text text-transparent">share</span>
              <svg
                className="absolute -bottom-2 left-0 w-full text-white/70 sm:-bottom-3"
                viewBox="0 0 300 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 13 C 70 3, 150 3, 297 10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>{' '}
            the music you love.
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 lg:mx-0 lg:text-xl">
            Auralys is the social home for your music taste. Rate the tracks you love, build your top, play blind tests
            with friends and find your next obsession through real people.
          </p>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-[#6738AA] shadow-[0_15px_40px_rgba(42,19,82,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(42,19,82,0.45)]"
            >
              Open Auralys
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={onWaitlistOpen}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              Get early access
            </button>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <div className="flex -space-x-3">
              {AVATARS.map((name) => (
                <img
                  key={name}
                  src={`/home/pfp-${name}.jpg`}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-[#7D64C0] object-cover"
                />
              ))}
            </div>
            <div className="text-sm text-white/80">
              <div className="flex items-center justify-center gap-0.5 text-amber-300 sm:justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              Rated 5/5 by our community
            </div>
          </div>
        </div>

        {/* Phones */}
        <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[600px] lg:h-[640px]">
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />

          <PhoneShot
            src="/home/screen-03.png"
            alt="Rating a track in Auralys"
            className="home-drift absolute left-[2%] top-[12%] w-[38%] opacity-95"
            style={{ '--r': '-9deg', animationDelay: '-2s' }}
          />
          <PhoneShot
            src="/home/screen-06.png"
            alt="An Auralys profile with badges and a personal top"
            className="home-drift absolute right-[2%] top-[12%] w-[38%] opacity-95"
            style={{ '--r': '9deg', animationDelay: '-4.5s' }}
          />
          <div className="absolute left-1/2 top-0 z-10 w-[50%] -translate-x-1/2">
            <PhoneShot src="/home/screen-01.png" alt="The Auralys home feed" eager className="home-drift w-full" />
          </div>

          {/* Floating chips */}
          <div className="home-drift absolute -left-2 top-[62%] z-20 hidden items-center gap-3 rounded-2xl border border-white/40 bg-white/85 px-4 py-3 text-[#2A1352] shadow-xl backdrop-blur-xl sm:flex" style={{ animationDelay: '-1s' }}>
            <div className="flex text-[#7B3FE4]">
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
              <Star size={15} strokeWidth={2} />
            </div>
            <div className="text-sm font-bold">4.0</div>
            <span className="rounded-full bg-[#F1EBFF] px-2 py-0.5 text-[11px] font-semibold text-[#7B3FE4]">Chill</span>
          </div>

          <div className="home-drift absolute -right-2 top-[26%] z-20 hidden items-center gap-3 rounded-2xl border border-white/40 bg-white/85 px-4 py-3 text-[#2A1352] shadow-xl backdrop-blur-xl sm:flex" style={{ animationDelay: '-3s' }}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
              <Flame size={18} />
            </div>
            <div>
              <div className="text-sm font-bold">2-day streak</div>
              <div className="text-xs text-[#2A1352]/60">Daily quests</div>
            </div>
          </div>

          <div className="absolute bottom-[4%] left-1/2 z-20 -translate-x-1/2">
            <div className="home-drift flex items-center gap-3 whitespace-nowrap rounded-full bg-[#2A1352]/90 py-2 pl-2 pr-5 text-sm font-semibold shadow-2xl backdrop-blur-xl" style={{ animationDelay: '-5s' }}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7B3FE4]">
                <Sparkles size={15} />
              </span>
              Who does this track belong to?
              <Equalizer className="text-[#C8B6FF]" bars={4} />
            </div>
          </div>
        </div>
      </div>

      {/* Wave into the next section */}
      <svg
        className="absolute inset-x-0 bottom-[-1px] h-16 w-full text-[#F6F3FF] sm:h-24"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 70 C 240 130, 480 10, 720 50 S 1200 120, 1440 40 L1440 120 L0 120 Z" />
      </svg>
    </section>
  );
}
