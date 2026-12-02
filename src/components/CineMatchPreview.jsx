import { useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BrainCircuit,
  Film,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';

const DISCOVER_MOVIES = [
  {
    id: 1,
    title: 'Interstellar',
    year: 2014,
    match: 97,
    rating: 4.5,
    genres: ['Sci-Fi', 'Drama'],
    palette: 'from-cyan-950 via-slate-900 to-blue-950',
    reason: 'Shared tags: space travel, time dilation, emotional score',
  },
  {
    id: 2,
    title: 'Arrival',
    year: 2016,
    match: 94,
    rating: 4.3,
    genres: ['Sci-Fi', 'Mystery'],
    palette: 'from-purple-950 via-zinc-900 to-rose-950',
    reason: 'SVD latent match + cerebral storytelling signal',
  },
  {
    id: 3,
    title: 'Ex Machina',
    year: 2014,
    match: 91,
    rating: 4.2,
    genres: ['Thriller', 'Sci-Fi'],
    palette: 'from-rose-950 via-slate-900 to-indigo-950',
    reason: 'Top-K Item-CF overlap from your 5★ sci-fi ratings',
  },
];

const NL_PROMPTS = [
  {
    query: 'Movies like Interstellar with less action',
    filters: ['Genres: Sci-Fi, Drama', 'Tone: Cerebral / Slow-Burn', 'Exclude: Heavy Action'],
    results: [
      { title: 'Arrival (2016)', match: '96%', why: 'Linguistics, non-linear time, contemplative mood' },
      { title: 'Contact (1997)', match: '93%', why: 'First-contact wonder & emotional core' },
    ],
  },
  {
    query: '90s mind-bending neo-noir thrillers',
    filters: ['Era: 1990–1999', 'Genres: Thriller, Mystery', 'Mood: Twist Ending'],
    results: [
      { title: 'Se7en (1995)', match: '95%', why: 'High collaborative overlap + dark atmosphere' },
      { title: 'Memento (2000)', match: '92%', why: 'Non-linear narrative & TF-IDF tag similarity' },
    ],
  },
];

export default function CineMatchPreview({ expanded = false }) {
  const [tab, setTab] = useState('discover');
  const [watchlist, setWatchlist] = useState([1]);
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [userRating, setUserRating] = useState(4.5);

  const toggleWatchlist = (id) => {
    setWatchlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const activePrompt = NL_PROMPTS[selectedPromptIdx];

  return (
    <div className="flex h-full flex-col bg-[#09090f] text-zinc-100 select-none">
      {/* Mini App Navbar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0e17] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-rose-600 text-white">
            <Film className="h-3.5 w-3.5" />
          </div>
          <span className="font-display text-xs font-extrabold tracking-tight text-white">
            Cine<span className="text-rose-400">Match</span>
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5 text-[10px] font-semibold">
          {[
            { id: 'discover', label: 'Discover' },
            { id: 'nlsearch', label: 'AI Search' },
            { id: 'engine', label: 'Hybrid ML' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2 py-1 transition ${
                tab === item.id
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Screen Content */}
      <div className={`flex-1 overflow-y-auto p-3 ${expanded ? 'space-y-4 p-5' : 'space-y-2.5'}`}>
        {tab === 'discover' && (
          <>
            {/* Hero matching CineMatch LandingPage */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#161224] via-[#0e0f18] to-[#1a0d14] p-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[9px] font-semibold text-rose-300">
                <Sparkles className="h-2.5 w-2.5" />
                32 Million MovieLens Ratings
              </div>
              <h4 className="mt-1.5 font-display text-sm font-extrabold leading-tight text-white">
                Discover films made{' '}
                <span className="bg-gradient-to-r from-rose-400 to-amber-300 bg-clip-text text-transparent">
                  for your taste.
                </span>
              </h4>
              <p className="mt-1 text-[10px] text-zinc-400">
                Personalized picks with transparent match percentages &amp; reasons.
              </p>
            </div>

            {/* Movie Cards Grid */}
            <div className="grid grid-cols-3 gap-2">
              {DISCOVER_MOVIES.map((movie) => {
                const inList = watchlist.includes(movie.id);
                return (
                  <div
                    key={movie.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#12131e]"
                  >
                    <div
                      className={`relative flex h-24 flex-col justify-between bg-gradient-to-br ${movie.palette} p-2`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-600/90 px-1.5 py-0.5 text-[8px] font-bold text-white">
                          <Sparkles className="h-2 w-2" />
                          {movie.match}%
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleWatchlist(movie.id)}
                          aria-label={`Toggle ${movie.title} watchlist`}
                          className={`rounded-full p-1 transition ${
                            inList ? 'bg-rose-600 text-white' : 'bg-black/60 text-zinc-200'
                          }`}
                        >
                          {inList ? (
                            <BookmarkCheck className="h-2.5 w-2.5" />
                          ) : (
                            <Bookmark className="h-2.5 w-2.5" />
                          )}
                        </button>
                      </div>

                      <p className="text-center font-display text-[11px] font-bold leading-tight text-white">
                        {movie.title}
                      </p>

                      <div className="flex items-center justify-between text-[8px]">
                        <span className="flex items-center gap-0.5 rounded bg-black/70 px-1 py-0.5 font-semibold text-amber-400">
                          <Star className="h-2 w-2 fill-amber-400" />
                          {movie.rating}
                        </span>
                        <span className="rounded bg-black/70 px-1 py-0.5 text-zinc-300">
                          {movie.year}
                        </span>
                      </div>
                    </div>

                    <div className="p-2">
                      <div className="flex flex-wrap gap-1">
                        {movie.genres.map((g) => (
                          <span
                            key={g}
                            className="rounded bg-white/5 px-1.5 py-0.5 text-[8px] text-zinc-300"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <p className="mt-1 line-clamp-2 text-[8px] leading-snug text-zinc-400">
                        {movie.reason}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === 'nlsearch' && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/10 bg-[#12131e] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-rose-300">
                <Search className="h-3 w-3" />
                Natural-Language AI Query Demo
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {NL_PROMPTS.map((item, idx) => (
                  <button
                    key={item.query}
                    type="button"
                    onClick={() => setSelectedPromptIdx(idx)}
                    className={`rounded-lg border px-2 py-1 text-left text-[9px] font-medium transition ${
                      selectedPromptIdx === idx
                        ? 'border-rose-500/50 bg-rose-500/15 text-white'
                        : 'border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    &quot;{item.query}&quot;
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {activePrompt.filters.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-amber-400/20 bg-amber-400/10 px-2 py-0.5 text-[9px] font-medium text-amber-300"
                >
                  {f}
                </span>
              ))}
            </div>

            <div className="space-y-1.5">
              {activePrompt.results.map((r) => (
                <div
                  key={r.title}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12131e] px-3 py-2"
                >
                  <div>
                    <p className="font-display text-xs font-bold text-white">{r.title}</p>
                    <p className="text-[9px] text-zinc-400">{r.why}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-rose-600/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                    {r.match} Match
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'engine' && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/10 bg-[#12131e] p-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-300">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  Hybrid Recommendation Weights
                </span>
                <span className="font-mono text-[9px] text-zinc-400">NDCG@10: 0.1205</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[9px]">
                {[
                  { label: 'TruncatedSVD (64 Latent Factors)', pct: '55%', color: 'bg-rose-500', width: 'w-[55%]' },
                  { label: 'TF-IDF Content (Genres + Tags)', pct: '30%', color: 'bg-amber-400', width: 'w-[30%]' },
                  { label: 'Top-K Item Collaborative Filtering', pct: '15%', color: 'bg-sky-400', width: 'w-[15%]' },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-zinc-300">
                      <span>{row.label}</span>
                      <span className="font-mono font-semibold">{row.pct}</span>
                    </div>
                    <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${row.color} ${row.width}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12131e] px-3 py-2">
              <div>
                <p className="text-[10px] font-semibold text-white">Real-Time Online Fold-In</p>
                <p className="text-[9px] text-zinc-400">Rate a film to update your taste vector</p>
              </div>
              <div className="flex items-center gap-1">
                {[3, 3.5, 4, 4.5, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setUserRating(val)}
                    className={`rounded px-1.5 py-0.5 text-[9px] font-bold transition ${
                      userRating === val
                        ? 'bg-amber-400 text-black'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {val}★
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
