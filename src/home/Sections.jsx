import { ArrowRight, ArrowUpRight, Gamepad2, Headphones, Camera, Mail, Music2, Palette, Users } from 'lucide-react';
import { APP_URL, CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL } from './links';
import { Balloon, Equalizer, Eyebrow, PhoneShot, Reveal } from './ui';

/* ---------------------------------------------------------------- Space */

const GAMES = [
  {
    icon: Gamepad2,
    title: 'Music Roulette',
    text: 'Everyone brings their songs. Guess who each track belongs to.',
    meta: ['2–6 players', '3 tracks', '20s listening'],
  },
  {
    icon: Headphones,
    title: 'Live Blind Test',
    text: 'Name the artist, then the title. Solo or with friends, 5 to 20 rounds, your genres, your era.',
    meta: ['Solo', 'With friends'],
  },
  {
    icon: Users,
    title: 'Clubs',
    text: 'Join clubs by vibe and find your people.',
    meta: ['Coming soon'],
  },
];

export function Space() {
  return (
    <section id="space" className="relative overflow-hidden bg-[#1A0838] px-5 py-24 text-white sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#7B3FE4]/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#A1A3F4]/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div className="order-2 lg:order-1">
          <Reveal className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[620px]">
            <PhoneShot
              src="/home/screen-05.png"
              alt="Creating a blind test in Auralys Space"
              className="absolute left-0 top-12 w-[52%] -rotate-6 opacity-90"
            />
            <PhoneShot
              src="/home/screen-04.png"
              alt="Auralys Space with Music Roulette"
              className="absolute right-0 top-0 w-[58%] rotate-3"
            />
            <div className="absolute -bottom-2 left-[4%] z-20 flex items-center gap-3 whitespace-nowrap rounded-full border border-white/15 bg-[#2A1352] px-5 py-3 text-sm font-semibold shadow-2xl shadow-black/40">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B9A] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF6B9A]" />
              </span>
              Live Blind Test
              <Equalizer className="h-4 text-[#C8B6FF]" />
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow className="!text-[#C8B6FF]">Auralys Space</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Music is better
              <br />
              <span className="bg-gradient-to-r from-[#C8B6FF] to-[#A1A3F4] bg-clip-text text-transparent">with friends.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Play, discover the latest releases and challenge your friends. A real hub built around the thing we love
              most: music. Perfect for parties.
            </p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {GAMES.map(({ icon: Icon, title, text, meta }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="group flex gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20 hover:bg-white/[0.08]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7B3FE4]/30 text-[#D9CCFF]">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {meta.map((m) => (
                        <span key={m} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/75">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#4B1F8F] transition hover:-translate-y-0.5"
            >
              Start a game
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Community */

const VOICES = [
  {
    name: 'Ines',
    handle: '@inesnic',
    avatar: 'inesnic',
    text: 'Since I started using it, I’ve discovered so many new artists. It has helped me diversify my music library and find some real hidden gems.',
  },
  {
    name: 'Clarice',
    handle: '@clarisse',
    avatar: 'clarisse',
    text: 'The app is really clean, easy to use, and I love the fact that you can play blind tests with your friends.',
  },
  {
    name: 'Anaëlle',
    handle: '@nanapct',
    avatar: 'nanapct',
    text: 'A refreshing music app that revolves around user reviews. It helps you discover new sounds and genres you might never have explored on your own.',
  },
  {
    name: 'Mael',
    handle: '@helixio',
    avatar: 'helixio',
    text: 'The music quizzes are fun and help me discover new songs. The app is intuitive and you quickly understand how everything works.',
  },
  {
    name: 'Lucas',
    handle: '@lucas_mlvrt',
    avatar: 'lucas_mlvrt',
    text: 'The games are really fun to play at parties. The rankings and daily quests also encourage you to explore new tracks.',
  },
];

export function Community() {
  return (
    <section id="community" className="relative overflow-hidden bg-gradient-to-b from-[#7D64C0] to-[#6738AA] px-5 py-24 text-white sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow>Voices of Auralys</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Music brings us together.
            </h2>
          </Reveal>
          <Reveal delay={100} className="flex items-end gap-6 lg:justify-end">
            <div>
              <div className="text-6xl font-extrabold tracking-tighter sm:text-7xl">20K+</div>
              <div className="mt-1 text-white/70">music lovers and counting</div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {VOICES.map((voice, i) => (
            <Reveal key={voice.handle} delay={(i % 3) * 90} className="mb-5 break-inside-avoid">
              <figure
                className={`rounded-[2rem] border p-7 backdrop-blur-xl ${
                  i === 0 ? 'border-white bg-white text-[#2A1352]' : 'border-white/20 bg-white/10'
                }`}
              >
                <div className={`flex gap-0.5 ${i === 0 ? 'text-[#7B3FE4]' : 'text-amber-300'}`} aria-label="5 out of 5">
                  {'★★★★★'}
                </div>
                <blockquote className={`mt-4 leading-relaxed ${i === 0 ? 'text-lg font-medium' : 'text-white/85'}`}>
                  “{voice.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img src={`/home/pfp-${voice.avatar}.jpg`} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-bold">{voice.name}</div>
                    <div className={`text-xs ${i === 0 ? 'text-[#2A1352]/55' : 'text-white/55'}`}>{voice.handle}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delay={200} className="mb-5 break-inside-avoid">
            <a
              href="/reviews"
              className="group flex items-center justify-between rounded-[2rem] border border-dashed border-white/35 p-7 font-bold transition hover:bg-white/10"
            >
              Read every review
              <ArrowUpRight size={20} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- More / explore */

const MORE = [
  {
    href: '/playground',
    eyebrow: 'Coming soon',
    title: 'The Community Playground',
    text: 'One balloon for the whole community. Every milestone it passes unlocks rewards for everyone.',
    visual: (
      <div className="relative h-full w-full bg-gradient-to-b from-[#A1A3F4] to-[#6738AA]">
        <div className="absolute left-1/2 top-6 -translate-x-1/2">
          <Balloon className="home-drift h-24 w-24 text-white" />
        </div>
        <Balloon className="home-drift absolute left-[18%] top-16 h-10 w-10 text-white/40" style={{ animationDelay: '-2s' }} />
        <Balloon className="home-drift absolute right-[16%] top-10 h-12 w-12 text-white/50" style={{ animationDelay: '-4s' }} />
      </div>
    ),
  },
  {
    href: '/brand',
    eyebrow: 'Free downloads',
    title: 'Brand & Story Kit',
    text: 'Story backgrounds for your Instagram music stickers, logos and colours. Tag @auralys.app.',
    visual: (
      <div className="flex h-full w-full items-end justify-center gap-3 bg-[#EAE3FF] px-6 pt-6">
        {['on-repeat', 'top-3', 'rate-this-song'].map((name, i) => (
          <img
            key={name}
            src={`/brand/stories/auralys-story-${name}.jpg`}
            alt=""
            loading="lazy"
            className={`w-[28%] rounded-t-xl object-cover shadow-xl transition duration-500 group-hover:-translate-y-2 ${
              i === 1 ? 'aspect-[9/14]' : 'aspect-[9/12]'
            }`}
          />
        ))}
      </div>
    ),
  },
  {
    href: '/contribute',
    eyebrow: 'Get involved',
    title: 'Be part of Auralys',
    text: 'An idea, some feedback, a bug? Auralys is built with the people who use it.',
    visual: (
      <div className="relative flex h-full w-full items-center justify-center bg-[#2A1352]">
        <div className="grid grid-cols-3 gap-2">
          {[Music2, Palette, Mail, Users, Headphones, Gamepad2].map((Icon, i) => (
            <div
              key={i}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition duration-500 group-hover:rotate-6 ${
                i % 2 ? 'bg-white/10 text-[#C8B6FF]' : 'bg-[#7B3FE4] text-white'
              }`}
            >
              <Icon size={20} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function More() {
  return (
    <section className="bg-[#F6F3FF] px-5 py-24 text-[#2A1352] sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl">
          <Eyebrow tone="dark">More from Auralys</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Beyond the app.</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {MORE.map((item, i) => (
            <Reveal key={item.href} delay={i * 100}>
              <a
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_10px_40px_rgba(103,56,170,0.08)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_rgba(103,56,170,0.16)]"
              >
                <div className="h-48 overflow-hidden">{item.visual}</div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#7B3FE4]">{item.eyebrow}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#2A1352]/65">{item.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-[#6738AA]">
                    Explore
                    <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Final CTA */

export function FinalCta({ onWaitlistOpen }) {
  return (
    <section className="bg-[#F6F3FF] px-5 pb-24 sm:px-6 sm:pb-32">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#A1A3F4] via-[#7D64C0] to-[#4B1F8F] px-6 py-20 text-center text-white sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        <Balloon className="home-drift pointer-events-none absolute -right-6 top-10 h-40 w-40 text-white/15 sm:right-16 sm:h-56 sm:w-56" />
        <Balloon className="home-drift pointer-events-none absolute bottom-8 left-8 h-16 w-16 text-white/20" style={{ animationDelay: '-3s' }} />

        <div className="relative">
          <Balloon className="mx-auto mb-8 h-16 w-16 text-white" />
          <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
            Make room for your music.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Give your taste a place to live. It’s free, and your first rating takes ten seconds.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#6738AA] shadow-[0_15px_40px_rgba(42,19,82,0.35)] transition hover:-translate-y-0.5"
            >
              Open Auralys
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={onWaitlistOpen}
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-8 py-4 font-semibold backdrop-blur-md transition hover:bg-white/20"
            >
              Get early access
            </button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-sm font-semibold text-white/80">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Camera size={16} /> @auralys.app
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Music2 size={16} /> TikTok
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail size={16} /> Contact
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
