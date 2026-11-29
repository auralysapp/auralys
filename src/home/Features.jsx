import { useEffect, useState } from 'react';
import { BadgeCheck, Bug, CalendarClock, Check, Compass, Flame, Plus, Sparkles, Star, Target } from 'lucide-react';
import { Balloon, Equalizer, Eyebrow, Reveal } from './ui';

const VIBE_OPTIONS = ['Chill', 'Nice', 'Soothing', 'Hype', 'Dreamy', 'Sad', 'Groovy'];

function StarButton({ index, value, hover, onPick, onHover }) {
  const shown = hover ?? value;
  const fill = Math.max(0, Math.min(1, shown - index));
  return (
    <span className="relative inline-block h-9 w-9 sm:h-10 sm:w-10">
      <Star className="absolute inset-0 h-full w-full text-white/35" strokeWidth={1.5} />
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        <Star className="h-9 w-9 text-white sm:h-10 sm:w-10" fill="currentColor" strokeWidth={0} />
      </span>
      {/* Two hit zones per star: left half and right half */}
      {[0.5, 1].map((part) => (
        <button
          key={part}
          type="button"
          aria-label={`Rate ${index + part} out of 5`}
          className={`absolute inset-y-0 ${part === 0.5 ? 'left-0' : 'right-0'} w-1/2 cursor-pointer`}
          onMouseEnter={() => onHover(index + part)}
          onFocus={() => onHover(index + part)}
          onClick={() => onPick(index + part)}
        />
      ))}
    </span>
  );
}

function RateDemo() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [vibes, setVibes] = useState(['Chill']);
  const [saved, setSaved] = useState(false);

  const toggleVibe = (vibe) => {
    setSaved(false);
    setVibes((current) =>
      current.includes(vibe) ? current.filter((v) => v !== vibe) : current.length < 3 ? [...current, vibe] : current
    );
  };

  const pick = (value) => {
    setRating(value);
    setSaved(false);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#8B6FE0] via-[#6E43C4] to-[#3E1880] p-7 text-white shadow-[0_30px_70px_rgba(62,24,128,0.35)] sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest">
          <Sparkles size={13} /> Try it
        </span>
        <span className="text-xs text-white/60">Nothing is saved, it’s a demo</span>
      </div>

      <div className="relative mt-8 flex items-center gap-5">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFD6E8] via-[#B9A2FF] to-[#5B2DB0] shadow-xl sm:h-28 sm:w-28">
          <Balloon className="h-12 w-12 text-white/90" />
          <Equalizer className="absolute bottom-2 right-2 h-4 text-white/80" bars={4} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Thoughts on this track?</p>
          <h3 className="mt-1 text-xl font-extrabold leading-tight tracking-tight sm:text-3xl">Your next obsession</h3>
          <p className="text-white/70">by Someone you’ll love</p>
        </div>
      </div>

      <div className="relative mt-8 flex items-center gap-4" onMouseLeave={() => setHover(null)}>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarButton key={i} index={i} value={rating} hover={hover} onPick={pick} onHover={setHover} />
          ))}
        </div>
        <span className="min-w-[3.5rem] rounded-xl bg-white/15 px-3 py-1.5 text-center text-lg font-extrabold tabular-nums">
          {(hover ?? rating).toFixed(1)}
        </span>
      </div>

      <div className="relative mt-6">
        <p className="mb-3 text-sm font-semibold text-white/80">
          Vibes <span className="font-normal text-white/50">· up to 3</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {VIBE_OPTIONS.map((vibe) => {
            const on = vibes.includes(vibe);
            return (
              <button
                key={vibe}
                type="button"
                onClick={() => toggleVibe(vibe)}
                aria-pressed={on}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                  on ? 'border-white bg-white text-[#6738AA]' : 'border-white/30 bg-white/5 text-white hover:bg-white/15'
                }`}
              >
                {vibe}
              </button>
            );
          })}
        </div>
      </div>

      <label className="relative mt-6 block">
        <span className="mb-3 block text-sm font-semibold text-white/80">Your thoughts</span>
        <textarea
          rows={3}
          maxLength={180}
          placeholder="Share your thoughts… (optional)"
          onChange={() => setSaved(false)}
          className="w-full resize-none rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/45 focus:border-white/60 focus:outline-none"
        />
      </label>

      <div className="relative mt-auto pt-6">
        <button
          type="button"
          disabled={rating === 0}
          onClick={() => setSaved(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 font-bold text-[#6738AA] transition hover:bg-[#F1EBFF] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saved ? (
            <span key="saved" className="home-pop inline-flex items-center gap-2">
              <Check size={18} /> {rating.toFixed(1)} · added to your diary
            </span>
          ) : rating === 0 ? (
            'Tap the stars to rate'
          ) : (
            'Submit rating'
          )}
        </button>
      </div>
    </div>
  );
}

function nextFridayDrop(now) {
  const target = new Date(now);
  target.setHours(18, 0, 0, 0);
  const daysUntilFriday = (5 - now.getDay() + 7) % 7;
  target.setDate(now.getDate() + daysUntilFriday);
  if (target <= now) target.setDate(target.getDate() + 7);
  return target;
}

function FridayDrop() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, nextFridayDrop(now) - now);
  const units = [
    ['d', Math.floor(diff / 86400000)],
    ['h', Math.floor(diff / 3600000) % 24],
    ['m', Math.floor(diff / 60000) % 60],
    ['s', Math.floor(diff / 1000) % 60],
  ];

  return (
    <Card className="bg-[#2A1352] text-white">
      <CardIcon className="bg-white/10 text-[#C8B6FF]">
        <CalendarClock size={20} />
      </CardIcon>
      <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Friday Drop</h3>
      <p className="mt-2 text-white/65">5 new tracks every week. The next drop lands in</p>
      <div className="mt-6 grid grid-cols-4 gap-2">
        {units.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white/10 py-3 text-center">
            <div className="text-2xl font-extrabold tabular-nums">{String(value).padStart(2, '0')}</div>
            <div className="text-[11px] uppercase tracking-widest text-white/50">{label}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Card({ className = '', children }) {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8 ${className}`}>{children}</div>
  );
}

function CardIcon({ className = '', children }) {
  return <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${className}`}>{children}</div>;
}

export default function Features() {
  return (
    <section id="features" className="relative bg-white px-5 py-24 text-[#2A1352] sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <Eyebrow tone="dark">Inside the app</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Everything your ears
            <br className="hidden sm:block" /> were asking for.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#2A1352]/65">
            Auralys isn’t just about listening. It’s about engaging with the art, curating your taste and discovering
            the undiscovered.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-6 lg:grid-rows-[auto_auto]">
          <Reveal className="lg:col-span-3 lg:row-span-2">
            <RateDemo />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-3">
            <Card className="bg-[#F6F3FF]">
              <div className="flex items-start justify-between">
                <CardIcon className="bg-[#EAE3FF] text-[#7B3FE4]">
                  <Target size={20} />
                </CardIcon>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-sm">
                  <Flame size={14} className="text-orange-500" /> Streak
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Daily quests</h3>
              <p className="mt-2 text-[#2A1352]/65">
                Small missions every day to push you out of your bubble: rate your daily pick, finish a blind test,
                share a thought.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  ['Rate your pick of the day', true],
                  ['Finish a Blind Test with a friend', true],
                  ['Share a musical thought in the feed', false],
                ].map(([label, done]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        done ? 'bg-[#7B3FE4] text-white' : 'border-2 border-[#D9CCFF]'
                      }`}
                    >
                      {done && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className={done ? 'text-[#2A1352]/50 line-through' : ''}>{label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-3">
            <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2">
              <Card className="bg-[#F6F3FF]">
                <CardIcon className="bg-[#EAE3FF] text-[#7B3FE4]">
                  <Compass size={20} />
                </CardIcon>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Discover</h3>
                <p className="mt-2 text-[#2A1352]/65">Trending, Discover and Ranking tabs to explore beyond your habits.</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {['Home', 'Trending', 'Discover', 'Ranking'].map((tab, i) => (
                    <span
                      key={tab}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                        i === 2 ? 'bg-[#7B3FE4] text-white' : 'bg-white text-[#2A1352]/70'
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
              </Card>

              <Card className="bg-[#F6F3FF]">
                <CardIcon className="bg-[#EAE3FF] text-[#7B3FE4]">
                  <BadgeCheck size={20} />
                </CardIcon>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Your profile</h3>
                <p className="mt-2 text-[#2A1352]/65">Your top, your badges, your ratings. Your taste, at a glance.</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {[
                    [Sparkles, 'Early User'],
                    [Bug, 'Bug Hunter'],
                  ].map(([Icon, label]) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#4B1F8F] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Icon size={12} /> {label}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#7D64C0]/50 px-3 py-1.5 text-xs font-bold text-[#7D64C0]">
                    <Plus size={12} /> Yours
                  </span>
                </div>
              </Card>
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-6">
            <FridayDropBanner />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FridayDropBanner() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_1.2fr]">
      <FridayDrop />
      <Card className="bg-gradient-to-br from-[#A1A3F4] to-[#7D64C0] text-white">
        <Balloon className="absolute -bottom-6 -right-4 h-44 w-44 text-white/15" />
        <h3 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          Rated, ranked and shared by real people.
        </h3>
        <p className="mt-4 max-w-md text-white/80">
          Follow users who share your exact sonic palette and let their ratings guide your next listen.
        </p>
        <a
          href="/features"
          className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 pt-3 text-sm font-bold text-[#6738AA] transition hover:-translate-y-0.5"
        >
          See every feature
        </a>
      </Card>
    </div>
  );
}
