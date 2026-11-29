import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ArrowDown, Archive, Check, Copy, Download, Music2, Smartphone, Sticker } from 'lucide-react';

const STORY_BACKGROUNDS = [
  { file: 'auralys-story-on-repeat.jpg', title: 'On Repeat', description: 'The song you can’t stop playing right now.' },
  { file: 'auralys-story-song-of-the-year.jpg', title: 'My Song of 2026', description: 'One song. Your #1 of the year.' },
  { file: 'auralys-story-top-3.jpg', title: 'My Top 3', description: 'Three frames for your podium. Add three music stickers.' },
  { file: 'auralys-story-now-spinning.jpg', title: 'Now Spinning', description: 'Drop your sticker over the record.' },
  { file: 'auralys-story-rate-this-song.jpg', title: 'Rate This Song', description: 'Add the song, then type your score out of 10.' },
  { file: 'auralys-story-just-the-vibe.jpg', title: 'Just the Vibe', description: 'A clean Auralys background for anything you want.' },
];

const RANKED_CARDS = [
  { file: 'auralys-ranked26-1-hook.jpg', title: 'Once a year is not enough' },
  { file: 'auralys-ranked26-2-tier-list.jpg', title: 'My 2026, ranked' },
  { file: 'auralys-ranked26-3-rate-it.jpg', title: 'Rate it before ’27' },
  { file: 'auralys-ranked26-4-album-of-the-year.jpg', title: 'Album of the Year 2026' },
];

const LOGOS = [
  { title: 'Balloon · White', note: 'For purple or dark backgrounds.', preview: '/brand/logo/auralys-balloon-white.svg', tile: 'bg-gradient-to-br from-[#A1A3F4] to-[#6738AA]', files: [['SVG', '/brand/logo/auralys-balloon-white.svg'], ['PNG', '/brand/logo/auralys-balloon-white.png']] },
  { title: 'App icon', note: 'Square, 1024 × 1024.', preview: '/brand/logo/auralys-icon-1024.png', tile: 'bg-white/10', icon: true, files: [['PNG', '/brand/logo/auralys-icon-1024.png']] },
];

const COLORS = [
  { name: 'Lavender', hex: '#A1A3F4', text: 'text-[#2A1352]' },
  { name: 'Auralys Purple', hex: '#7D64C0', text: 'text-white' },
  { name: 'Deep Violet', hex: '#6738AA', text: 'text-white' },
  { name: 'White', hex: '#FFFFFF', text: 'text-[#6738AA]' },
];

const STEPS = [
  { icon: Download, title: 'Download a background', text: 'Pick one below and save it. On iPhone, press and hold the image, then tap “Save to Photos”.' },
  { icon: Smartphone, title: 'Open it in your story', text: 'Create a new Instagram story and choose the background from your camera roll.' },
  { icon: Sticker, title: 'Add the Music sticker', text: 'Tap the sticker icon, choose Music, pick your song and place it on the frame. Tag @auralys.app so we can repost you.' },
];

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/50">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">{children}</p>}
    </div>
  );
}

function DownloadButton({ href, children, variant = 'glass' }) {
  const styles = variant === 'solid'
    ? 'bg-white text-purple-700 hover:bg-purple-50 shadow-lg shadow-black/10'
    : 'border border-white/30 bg-white/10 text-white hover:bg-white/20';
  return (
    <a href={href} download className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${styles}`}>
      <Download size={16} />
      {children}
    </a>
  );
}

function StoryCard({ item, folder }) {
  const src = `/brand/${folder}/${item.file}`;
  return (
    <article className="group flex min-w-0 flex-col gap-4">
      <a href={src} download className="block overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl shadow-black/10">
        <img src={src} alt={item.title} loading="lazy" className="aspect-[9/16] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
      </a>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-bold">{item.title}</h3>
          {item.description && <p className="mt-1 text-sm leading-relaxed text-white/65">{item.description}</p>}
        </div>
        <a href={src} download aria-label={`Download ${item.title}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-purple-700 transition-colors hover:bg-purple-50">
          <Download size={18} />
        </a>
      </div>
    </article>
  );
}

function ColorSwatch({ color }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(color.hex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };
  return (
    <button type="button" onClick={copy} style={{ backgroundColor: color.hex }}
      className={`flex aspect-[4/3] flex-col justify-between rounded-3xl p-5 text-left shadow-xl shadow-black/10 ring-1 ring-white/20 transition-transform hover:-translate-y-1 ${color.text}`}>
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-80">
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Copied' : 'Copy'}
      </span>
      <span>
        <span className="block text-lg font-bold">{color.name}</span>
        <span className="block font-mono text-sm opacity-80">{color.hex}</span>
      </span>
    </button>
  );
}

export default function Brand() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#999cf0] via-[#7951c1] to-[#54258f] text-white selection:bg-white/30">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

      <Navbar />

      <main className="relative z-10">
        {/* HERO */}
        <section className="px-4 pb-24 pt-40 text-center sm:pt-48">
          <div className="mx-auto max-w-4xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-widest text-white/80">
              <Music2 size={15} />
              Brand & Story Kit
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
              Your song.
              <br />
              <span className="text-white/65">
                On your story.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
              Download our story backgrounds, add the Instagram Music sticker
              and share your taste. Our logo and colors are here too.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#stories"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-purple-700 transition hover:-translate-y-1"
              >
                Get the backgrounds
                <ArrowDown size={18} />
              </a>
              <a
                href="/brand/auralys-brand-kit.zip"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold transition hover:-translate-y-1 hover:bg-white/20"
              >
                Full kit (.zip)
                <Archive size={18} />
              </a>
            </div>

          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="How it works" title="Three taps to a story." />
          <ol className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-purple-700"><s.icon size={22} /></span>
                  <span className="text-5xl font-bold text-white/20">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Story backgrounds */}
        <section id="stories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Story backgrounds" title="Made for your music sticker.">
            Every background is 1080 × 1920 with a frame left empty for your song. Instagram’s own buttons sit at the top and bottom, so the frames stay clear of them.
          </SectionTitle>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
            {STORY_BACKGROUNDS.map(item => <StoryCard key={item.file} item={item} folder="stories" />)}
          </div>
        </section>

        {/* Ranked '26 */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Campaign · December 2026" title="Ranked ’26">
            Your year, ranked. Post these as they are, or add your own song on top. Tag @auralys.app so we can repost your ranking.
          </SectionTitle>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 lg:gap-x-8">
            {RANKED_CARDS.map(item => <StoryCard key={item.file} item={item} folder="ranked-26" />)}
          </div>
        </section>

        {/* Logo */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Logo" title="The balloon.">
            Our hot air balloon stands for music that lifts you up. Use it in white, on our purple gradient.
          </SectionTitle>
          <div className="grid gap-5 md:grid-cols-2">
            {LOGOS.map(l => (
              <article key={l.title} className="overflow-hidden rounded-3xl border border-white/20 bg-white/10">
                <div className={`flex aspect-[4/3] items-center justify-center ${l.tile}`}>
                  <img src={l.preview} alt={l.title} className={l.icon ? 'h-36 w-36 rounded-[2rem] shadow-2xl shadow-black/20' : 'h-36 w-auto'} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 p-6">
                  <div>
                    <h3 className="font-bold">{l.title}</h3>
                    <p className="text-sm text-white/65">{l.note}</p>
                  </div>
                  <div className="flex gap-2">
                    {l.files.map(([label, href]) => <DownloadButton key={href} href={href}>{label}</DownloadButton>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Colors + type */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Colors" title="Lavender to violet.">
            Our gradient goes from lavender to deep violet, always with white on top. Click a color to copy its code.
          </SectionTitle>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {COLORS.map(c => <ColorSwatch key={c.hex} color={c} />)}
          </div>
          <div className="mt-5 flex flex-col justify-between gap-6 rounded-3xl border border-white/20 bg-white/10 p-7 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-white/50">Typeface</p>
              <p className="text-5xl font-bold tracking-tight sm:text-6xl">Inter</p>
            </div>
            <p className="max-w-md text-white/70">Bold and tight for headlines, regular for text. Free on Google Fonts.</p>
          </div>
        </section>

        {/* Usage */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Usage" title="A few simple rules." />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-7">
              <h3 className="mb-4 text-xl font-bold">Please do</h3>
              <ul className="space-y-3 text-white/80">
                <li>Use the backgrounds for your own stories and posts.</li>
                <li>Add music, text, stickers and drawings on top.</li>
                <li>Tag @auralys.app so we can see and repost your story.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/20 bg-white/10 p-7">
              <h3 className="mb-4 text-xl font-bold">Please don’t</h3>
              <ul className="space-y-3 text-white/80">
                <li>Change the shape or colors of the balloon.</li>
                <li>Use our assets to suggest a partnership with Auralys.</li>
                <li>Sell the backgrounds or put them in your own paid product.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-white p-8 text-[#2A1352] shadow-2xl shadow-black/15 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything in one file.</h2>
              <p className="mt-2 text-[#6B6189]">Logo, story backgrounds and the Ranked ’26 cards.</p>
            </div>
            <a href="/brand/auralys-brand-kit.zip" download className="inline-flex items-center gap-2 rounded-full bg-[#6738AA] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#54258f]">
              <Archive size={18} /> Download the kit
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
