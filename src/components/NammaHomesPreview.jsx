import { useState } from 'react';
import {
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  Search,
  Sparkles,
  TrendingDown,
} from 'lucide-react';

const SAMPLE_LISTINGS = [
  {
    id: 1,
    title: 'Prestige Lakeside Retreat',
    locality: 'Whitefield',
    type: 'Apartment',
    priceLabel: '₹68.5 L',
    aiEstLabel: '₹79.6 L',
    badge: 'Good Deal',
    diff: '-14%',
    bhk: 2,
    bath: 2,
    sqft: '1,240 sq.ft',
    gradient: 'from-teal-800 via-emerald-700 to-teal-950',
  },
  {
    id: 2,
    title: '100ft Road Sky Terrace',
    locality: 'Indiranagar',
    type: 'Penthouse',
    priceLabel: '₹1.42 Cr',
    aiEstLabel: '₹1.39 Cr',
    badge: 'Fair Price',
    diff: '+2%',
    bhk: 3,
    bath: 3,
    sqft: '1,880 sq.ft',
    gradient: 'from-slate-800 via-teal-800 to-amber-900',
  },
];

const LOCALITY_RATES = {
  Whitefield: { rate: 6450, deals: 42, avgPrice: '₹81 L' },
  Indiranagar: { rate: 11200, deals: 19, avgPrice: '₹1.58 Cr' },
  Koramangala: { rate: 10400, deals: 27, avgPrice: '₹1.36 Cr' },
  'HSR Layout': { rate: 7950, deals: 31, avgPrice: '₹96 L' },
};

const MAP_PINS = [
  { name: 'Hebbal', x: '44%', y: '18%', rate: '₹7,400/sqft', deals: 18 },
  { name: 'Indiranagar', x: '58%', y: '44%', rate: '₹11,200/sqft', deals: 19 },
  { name: 'Whitefield', x: '80%', y: '47%', rate: '₹6,450/sqft', deals: 42 },
  { name: 'Koramangala', x: '55%', y: '63%', rate: '₹10,400/sqft', deals: 27 },
  { name: 'HSR Layout', x: '61%', y: '78%', rate: '₹7,950/sqft', deals: 31 },
];

export default function NammaHomesPreview({ expanded = false }) {
  const [tab, setTab] = useState('listings');
  const [favs, setFavs] = useState([1]);
  const [locality, setLocality] = useState('Whitefield');
  const [bhk, setBhk] = useState(2);
  const [sqft, setSqft] = useState(1250);
  const [activePin, setActivePin] = useState(MAP_PINS[2]);

  const toggleFav = (id) => {
    setFavs((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const baseRate = LOCALITY_RATES[locality]?.rate || 6500;
  const bhkFactor = bhk === 3 ? 1.07 : bhk === 4 ? 1.14 : 1;
  const estimatedLakhs = Math.round(((baseRate * sqft * bhkFactor) / 100000) * 10) / 10;
  const formattedEst =
    estimatedLakhs >= 100
      ? `₹${(estimatedLakhs / 100).toFixed(2)} Cr`
      : `₹${estimatedLakhs.toFixed(1)} L`;

  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900 select-none">
      {/* Mini App Navbar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Building2 className="h-3.5 w-3.5" />
          </div>
          <span className="font-display text-xs font-extrabold text-slate-900">
            Namma<span className="text-teal-700">Homes</span>
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-[10px] font-semibold">
          {[
            { id: 'listings', label: 'Listings UI' },
            { id: 'predictor', label: 'AI Predictor' },
            { id: 'map', label: 'Bengaluru Map' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2 py-1 transition ${
                tab === item.id
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Screen Content */}
      <div className={`flex-1 overflow-y-auto p-3 ${expanded ? 'space-y-4 p-5' : 'space-y-2.5'}`}>
        {tab === 'listings' && (
          <>
            {/* Hero Strip matching NammaHomes LandingPage */}
            <div className="rounded-xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 p-3 text-white">
              <div className="inline-flex items-center gap-1 rounded-full bg-teal-800/70 px-2 py-0.5 text-[9px] font-semibold text-teal-100 ring-1 ring-teal-500/30">
                <Sparkles className="h-2.5 w-2.5 text-amber-400" />
                ML Fair Price Intelligence
              </div>
              <h4 className="mt-1.5 font-display text-sm font-extrabold leading-tight">
                Discover Bengaluru Homes with{' '}
                <span className="text-amber-400">Transparent Pricing</span>
              </h4>
              <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white p-1 text-[10px] text-slate-700">
                <Search className="ml-1.5 h-3 w-3 text-slate-400" />
                <span className="truncate text-slate-500">
                  &quot;2 BHK in Whitefield below 80 lakhs&quot;
                </span>
                <span className="ml-auto shrink-0 rounded-md bg-teal-700 px-2 py-0.5 font-semibold text-white">
                  Search
                </span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center">
              <div>
                <p className="text-[9px] uppercase text-slate-500">Trained Rows</p>
                <p className="font-display text-xs font-extrabold text-slate-900">11,980</p>
              </div>
              <div>
                <p className="text-[9px] uppercase text-slate-500">Good Deals</p>
                <p className="font-display text-xs font-extrabold text-emerald-700">38%</p>
              </div>
              <div>
                <p className="text-[9px] uppercase text-slate-500">Test MAE</p>
                <p className="font-display text-xs font-extrabold text-slate-900">32.7 L</p>
              </div>
            </div>

            {/* Property Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              {SAMPLE_LISTINGS.map((prop) => {
                const isFav = favs.includes(prop.id);
                const isGood = prop.badge === 'Good Deal';
                return (
                  <div
                    key={prop.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className={`relative h-16 bg-gradient-to-br ${prop.gradient} p-2`}>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold ${
                          isGood
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-sky-200 bg-sky-50 text-sky-800'
                        }`}
                      >
                        {isGood ? (
                          <TrendingDown className="h-2.5 w-2.5" />
                        ) : (
                          <CheckCircle2 className="h-2.5 w-2.5" />
                        )}
                        {prop.badge} ({prop.diff})
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFav(prop.id)}
                        aria-label="Toggle sample favourite"
                        className={`absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full transition ${
                          isFav ? 'bg-rose-600 text-white' : 'bg-white/90 text-slate-700'
                        }`}
                      >
                        <Heart className={`h-2.5 w-2.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                      <span className="absolute bottom-1.5 left-2 rounded bg-slate-900/75 px-1.5 py-0.5 text-[8px] font-medium text-white">
                        {prop.type}
                      </span>
                    </div>
                    <div className="p-2">
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="font-display text-xs font-bold text-slate-900">
                          {prop.priceLabel}
                        </span>
                        <span className="text-[9px] text-slate-500">AI: {prop.aiEstLabel}</span>
                      </div>
                      <p className="mt-0.5 truncate font-display text-[11px] font-semibold text-slate-900">
                        {prop.title}
                      </p>
                      <p className="flex items-center gap-0.5 text-[9px] text-slate-500">
                        <MapPin className="h-2.5 w-2.5 text-teal-700" />
                        {prop.locality}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between border-t border-slate-100 pt-1 text-[9px] text-slate-600">
                        <span className="flex items-center gap-0.5">
                          <BedDouble className="h-2.5 w-2.5" /> {prop.bhk}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Bath className="h-2.5 w-2.5" /> {prop.bath}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Maximize2 className="h-2.5 w-2.5" /> {prop.sqft}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === 'predictor' && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800">
                  <Sparkles className="h-3 w-3" /> Interactive Estimator Demo
                </span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-mono text-slate-600">
                  RandomForestRegressor
                </span>
              </div>
              <p className="mt-0.5 text-[10px] text-slate-600">
                Try changing locality, BHK, or area to preview the live ML valuation flow.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-[10px]">
              <div>
                <label className="block font-semibold text-slate-500">Locality</label>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-1.5 py-1 font-medium text-slate-900"
                >
                  {Object.keys(LOCALITY_RATES).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-500">BHK</label>
                <div className="mt-1 flex gap-1">
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setBhk(n)}
                      className={`flex-1 rounded-md py-1 font-bold transition ${
                        bhk === n
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-500">Total Sq.ft</label>
                <div className="mt-1 flex gap-1">
                  {[1100, 1250, 1650].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSqft(s)}
                      className={`flex-1 rounded-md py-1 font-bold transition ${
                        sqft === s
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-teal-900 to-slate-900 p-3 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-teal-200">
                    Estimated Market Valuation
                  </p>
                  <p className="mt-0.5 font-display text-xl font-extrabold text-amber-400">
                    {formattedEst}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  <CheckCircle2 className="h-3 w-3" /> Fair Price Band
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-2 text-[9px] text-teal-100">
                <div>
                  <span className="block text-teal-300/80">Locality Avg</span>
                  <span className="font-semibold">₹{baseRate.toLocaleString('en-IN')}/sqft</span>
                </div>
                <div>
                  <span className="block text-teal-300/80">Configuration</span>
                  <span className="font-semibold">
                    {bhk} BHK • {sqft} sqft
                  </span>
                </div>
                <div>
                  <span className="block text-teal-300/80">Active Deals</span>
                  <span className="font-semibold">{LOCALITY_RATES[locality].deals} listings</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'map' && (
          <div className="space-y-2.5">
            <div className="relative h-44 overflow-hidden rounded-xl border border-slate-200 bg-[#e6eef2]">
              {/* Stylized Bengaluru Road Grid */}
              <svg
                viewBox="0 0 400 200"
                className="h-full w-full opacity-55"
                aria-hidden="true"
              >
                <path
                  d="M0 100 Q 190 70 400 110 M180 0 Q 210 100 175 200 M70 25 Q 200 110 340 175 M30 165 Q 200 100 350 20"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="205" cy="100" r="65" stroke="#0f766e" strokeDasharray="4 4" fill="none" opacity="0.45" />
                <circle cx="205" cy="100" r="28" stroke="#0f766e" fill="#14b8a6" fillOpacity="0.08" />
              </svg>

              {MAP_PINS.map((pin) => {
                const selected = activePin.name === pin.name;
                return (
                  <button
                    key={pin.name}
                    type="button"
                    onClick={() => setActivePin(pin)}
                    style={{ left: pin.x, top: pin.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold shadow-md transition ${
                      selected
                        ? 'z-10 scale-110 bg-teal-700 text-white ring-2 ring-amber-400'
                        : 'bg-white text-slate-800 hover:bg-teal-50'
                    }`}
                  >
                    <MapPin className="h-2.5 w-2.5" />
                    {pin.name}
                  </button>
                );
              })}

              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-lg bg-white/95 px-2.5 py-1.5 text-[10px] shadow backdrop-blur">
                <div>
                  <span className="font-display font-bold text-slate-900">{activePin.name}</span>
                  <span className="ml-1.5 text-slate-500">({activePin.deals} verified homes)</span>
                </div>
                <span className="font-bold text-teal-700">{activePin.rate}</span>
              </div>
            </div>
            <p className="text-center text-[10px] text-slate-500">
              Interactive Leaflet + OpenStreetMap explorer with verified Bengaluru locality centroids
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
