"use client";

import { useEffect, useState } from "react";
import { Calculator, DollarSign, SlidersHorizontal, TrendingUp } from "lucide-react";
import { storageProviders } from "@/config/home.details";
import type { HomeSavingText } from "@/config/text/home.text";
import { Reveal } from "@/components/home/home-utils";

export function SavingsCalculator({ text }: { text: HomeSavingText }) {
  const [storageSize, setStorageSize] = useState(50);
  const [customProvider, setCustomProvider] = useState({
    name: text.custom,
    costPerGB: 0.025,
    color: "#6B7280",
  });
  const [userSavingsData, setUserSavingsData] = useState({
    currentStorageUsed: 0,
    totalImagesSaved: 0,
    monthsUsed: 0,
  });

  useEffect(() => {
    // Image data lives in the server-side library (synced across devices), not
    // in localStorage. Fetch it for signed-in visitors; unauthenticated ones
    // simply keep the default zeros.
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/v1/library", { cache: "no-store" });
        if (!res.ok) return; // 401 when not signed in — leave defaults.
        const data = await res.json();
        const images = (Array.isArray(data.images) ? data.images : []) as {
          size?: number;
          createdOn?: string;
          deleted?: boolean;
        }[];
        const active = images.filter((file) => !file.deleted);

        const totalSize = active.reduce((sum, file) => sum + (file.size ?? 0), 0);
        let monthsUsed = 1;
        const createdDates = active
          .map((file) => file.createdOn)
          .filter((date): date is string => Boolean(date))
          .map((date) => new Date(date));
        if (createdDates.length > 0) {
          const oldest = new Date(Math.min(...createdDates.map((date) => date.getTime())));
          const now = new Date();
          monthsUsed =
            (now.getFullYear() - oldest.getFullYear()) * 12 +
            (now.getMonth() - oldest.getMonth()) +
            1;
        }

        if (cancelled) return;
        setUserSavingsData({
          currentStorageUsed: Number((totalSize / (1024 * 1024 * 1024)).toFixed(4)),
          totalImagesSaved: active.length,
          monthsUsed,
        });
      } catch {
        // Ignore network/parse failures — defaults remain.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const monthlyCost = (provider: { costPerGB: number }, sizeGB: number) =>
    provider.costPerGB * sizeGB;
  const yearlyCost = (provider: { costPerGB: number }, sizeGB: number) =>
    monthlyCost(provider, sizeGB) * 12;
  const userSavings = (provider: { costPerGB: number }) => {
    const monthly = monthlyCost(provider, userSavingsData.currentStorageUsed);
    return { monthly, total: monthly * userSavingsData.monthsUsed };
  };

  const providers = [...storageProviders, customProvider];

  return (
    <section className="bg-sun2/30 px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
            {text.title[0]} <span className="pk-gt">{text.title[1]}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-mut">{text.description}</p>
        </Reveal>

        <Reveal>
          <div className="pk-card mb-8 rounded-[2rem] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-sun2 text-amber-600">
                <SlidersHorizontal className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-extrabold text-ink">{text.calculator.title}</h3>
            </div>

            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between gap-3">
                <label htmlFor="storage-size" className="text-base font-medium text-ink-soft">
                  {text.calculator.storageSize}
                </label>
                <div className="text-2xl font-bold text-leaf">{storageSize} GB</div>
              </div>
              <input
                id="storage-size"
                type="range"
                min={1}
                max={1000}
                value={storageSize}
                onChange={(event) => setStorageSize(Number(event.target.value))}
                className="h-3 w-full cursor-pointer appearance-none rounded-lg"
                style={{
                  background: `linear-gradient(to right, rgb(var(--app-leaf)) 0%, rgb(var(--app-leaf)) ${
                    (storageSize / 1000) * 100
                  }%, rgb(var(--app-line)) ${(storageSize / 1000) * 100}%, rgb(var(--app-line)) 100%)`,
                }}
              />
              <div className="mt-2 flex justify-between text-sm text-mutedInk">
                <span>1 GB</span>
                <span>500 GB</span>
                <span>1000 GB</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="custom-provider" className="mb-2 block text-sm font-medium text-ink-soft">
                  {text.calculator.custom}
                </label>
                <input
                  id="custom-provider"
                  type="text"
                  value={customProvider.name}
                  onChange={(event) =>
                    setCustomProvider((previous) => ({ ...previous, name: event.target.value }))
                  }
                  className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-ink outline-none focus:ring-2 focus:ring-leaf/30"
                />
              </div>
              <div>
                <label htmlFor="custom-cost" className="mb-2 block text-sm font-medium text-ink-soft">
                  {text.calculator.cost} ($)
                </label>
                <input
                  id="custom-cost"
                  type="number"
                  step="0.001"
                  value={customProvider.costPerGB}
                  onChange={(event) =>
                    setCustomProvider((previous) => ({
                      ...previous,
                      costPerGB: Number(event.target.value),
                    }))
                  }
                  className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-ink outline-none focus:ring-2 focus:ring-leaf/30"
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="pk-btn rounded-[2rem] bg-leaf p-6 text-[#141414] shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="font-display text-xl font-bold">PikDB</h4>
              <span className="rounded-lg bg-white/20 p-2">
                <DollarSign className="h-5 w-5" />
              </span>
            </div>
            <div className="text-4xl font-bold">$0.00</div>
            <p className="mt-2 text-sm opacity-90">
              {text.calculator.perMonth} · {storageSize} GB
            </p>
            <div className="mt-4 rounded-lg bg-white/10 p-3">
              <p className="text-sm font-medium">{text.calculator.free}</p>
            </div>
          </div>

          {providers.slice(0, 2).map((provider) => (
            <div key={provider.name} className="pk-btn pk-card rounded-[2rem] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-display text-xl font-bold text-ink">{provider.name}</h4>
                <span className="rounded-lg p-2" style={{ backgroundColor: `${provider.color}20` }}>
                  <Calculator className="h-5 w-5" style={{ color: provider.color }} />
                </span>
              </div>
              <div className="text-4xl font-bold text-ink">
                ${monthlyCost(provider, storageSize).toFixed(2)}
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                {text.calculator.perMonth} · {storageSize} GB
              </p>
              <div className="mt-4 rounded-lg bg-red-50 p-3">
                <p className="text-sm font-medium text-red-600">
                  ${yearlyCost(provider, storageSize).toFixed(2)}/{text.calculator.perYear}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <div className="rounded-[2rem] bg-[#172033] p-6 text-[#FFF8E1] shadow-lg sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="rounded-xl bg-white/10 p-3">
                <TrendingUp className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl font-bold">{text.calculator.actualSaving}</h3>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-6 text-center md:grid-cols-4">
              <div>
                <div className="text-3xl font-bold">{userSavingsData.currentStorageUsed} GB</div>
                <p className="text-sm opacity-80">{text.calculator.saving[0]}</p>
              </div>
              <div>
                <div className="text-3xl font-bold">
                  {userSavingsData.totalImagesSaved.toLocaleString()}
                </div>
                <p className="text-sm opacity-80">{text.calculator.saving[1]}</p>
              </div>
              <div>
                <div className="text-3xl font-bold">{userSavingsData.monthsUsed}</div>
                <p className="text-sm opacity-80">{text.calculator.saving[2]}</p>
              </div>
              <div>
                <div className="text-3xl font-bold">$0</div>
                <p className="text-sm opacity-80">{text.calculator.saving[3]}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {storageProviders.map((provider) => {
                const savings = userSavings(provider);
                return (
                  <div
                    key={provider.name}
                    className="pk-btn rounded-xl bg-white/10 p-4 text-center"
                  >
                    <h4 className="mb-2 font-semibold">vs {provider.name}</h4>
                    <div className="mb-1 text-2xl font-bold">${savings.total.toFixed(4)}</div>
                    <p className="text-xs opacity-80">{text.calculator.saved}</p>
                    <p className="mt-1 text-xs opacity-70">
                      ${savings.monthly.toFixed(4)}/{text.calculator.month}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
