"use client";

import { useEffect, useRef, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

/*********************************
 * Utils
 *********************************/
function formatUSD(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      options ?? { threshold: 0.25 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [options]);
  return { ref, inView } as const;
}

/*********************************
 * Animated Million Ticker (hero)
 *********************************/
function MillionTicker({ target = 1_000_000, duration = 1800, className = "" }: { target?: number; duration?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - (1 - p) * (1 - p); // easeOutQuad
      setVal(Math.floor(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [inView, duration, target]);
  return (
    <span ref={ref} className={className}>
      {formatUSD(val)}
    </span>
  );
}

/*********************************
 * Simulated Market (multi-line)
 *********************************/
const COMPANIES = [
  { id: "vg", name: "VoltGrid" },
  { id: "nb", name: "Nordic BioAI" },
  { id: "sf", name: "StreamForge" },
] as const;

type Row = { name: string } & { [K in typeof COMPANIES[number]["id"]]?: number };

function generateMultiStockData(len = 60): Row[] {
  const base: Record<string, number> = { vg: 100, nb: 102, sf: 98 };
  const data: Row[] = [];
  for (let i = 0; i < len; i++) {
    const row: Row = { name: i.toString() };
    for (const c of COMPANIES) {
      base[c.id] += (Math.random() - 0.5) * 3.8;
      row[c.id] = Math.max(85, Math.min(120, base[c.id]));
    }
    data.push(row);
  }
  return data;
}

function LatestPrices({ data }: { data: Row[] }) {
  if (!data?.length) return null;
  const last = data[data.length - 1];
  const fmt = (n: number) => `$${n.toFixed(2)}`;
  const color: Record<string, string> = { vg: "#38bdf8", nb: "#22c55e", sf: "#a78bfa" };
  return (
    <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
      {COMPANIES.map((c) => (
        <div key={c.id} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color[c.id] }} />
            <span className="font-medium text-neutral-200">{c.name}</span>
          </div>
          <span className="text-neutral-300">{fmt(Number(last[c.id] ?? 0))}</span>
        </div>
      ))}
    </div>
  );
}

function StockDemo() {
  const [data, setData] = useState<Row[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Generate initial data on client side
    setData(generateMultiStockData());
    
    const id = setInterval(() => setData(generateMultiStockData()), 4500);
    return () => clearInterval(id);
  }, []);

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
        <div className="text-sm text-neutral-400 mb-2">Live Market Simulation (demo)</div>
        <div className="h-72 flex items-center justify-center">
          <div className="text-neutral-500">Loading market data...</div>
        </div>
      </div>
    );
  }

  const color: Record<string, string> = { vg: "#38bdf8", nb: "#22c55e", sf: "#a78bfa" };
  const formatter = (value: number, key: string) => {
    const name = COMPANIES.find((c) => c.id === key)?.name ?? key;
    return [`$${Number(value).toFixed(2)}`, name];
  };

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
      <div className="text-sm text-neutral-400 mb-2">Live Market Simulation (demo)</div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 12, right: 12, top: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="name" hide />
            <YAxis domain={[85, 120]} hide />
            <Tooltip
              formatter={formatter}
              contentStyle={{ backgroundColor: "#0a0a0a", border: "none", color: "#fff" }}
              labelStyle={{ color: "#999" }}
            />
            <Line type="monotone" dataKey="vg" stroke={color.vg} strokeWidth={2} dot={false} isAnimationActive name="VoltGrid" />
            <Line type="monotone" dataKey="nb" stroke={color.nb} strokeWidth={2} dot={false} isAnimationActive name="Nordic BioAI" />
            <Line type="monotone" dataKey="sf" stroke={color.sf} strokeWidth={2} dot={false} isAnimationActive name="StreamForge" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <LatestPrices data={data} />
      <p className="mt-2 text-xs text-neutral-400">Simulated trends for demo purposes — names and prices are illustrative.</p>
    </div>
  );
}

/*********************************
 * Page
 *********************************/
export default function PitchTankLanding() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(0,140,255,0.35),transparent_70%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Top tag */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-300">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400" /> High‑stakes VC simulation • Ottawa
            </div>
            <h1 className="mt-4 text-5xl md:text-6xl font-semibold leading-tight">PitchTank — Where Ideas Meet Investors</h1>
            <p className="mt-4 text-neutral-300 text-lg md:text-xl">
              Experience the thrill of investing with <span className="text-white font-medium">$1,000,000</span> in simulated capital.
            </p>
            <div className="mt-4 text-3xl md:text-4xl font-semibold text-sky-400">
              Your Wallet: <MillionTicker className="ml-2" />
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <a 
                href="https://luma.com/03bizmpf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="rounded-xl bg-sky-500 text-neutral-950 px-5 py-3 font-semibold hover:bg-sky-400 hover:scale-105 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl"
              >
                Get Tickets
              </a>
              <a 
                href="https://luma.com/03bizmpf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="rounded-xl border border-neutral-700 px-5 py-3 font-semibold hover:border-neutral-500 hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                Apply to Pitch
              </a>
            </div>
          </div>

          {/* Hero demo */}
          <div className="mt-12">
            <StockDemo />
          </div>
        </div>
      </section>
    </div>
  );
}

/*********************************
 * (Lightweight runtime tests)
 * These are simple sanity checks that run in dev builds.
 *********************************/
if (process.env.NODE_ENV !== "production") {
  // Test: generated data shape & bounds
  const sample = generateMultiStockData(5);
  console.assert(Array.isArray(sample) && sample.length === 5, "generateMultiStockData should return array of requested length");
  for (const row of sample) {
    for (const c of COMPANIES) {
      const v = row[c.id];
      console.assert(typeof v === "number" && v >= 85 && v <= 120, `value for ${c.id} should be within [85,120], got ${v}`);
    }
  }
}
