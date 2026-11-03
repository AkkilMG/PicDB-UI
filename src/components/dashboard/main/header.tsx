"use client";

import { Search } from "lucide-react";

export default function MainDashboardHeader({
  data,
  searchForImage,
}: {
  data: any;
  searchForImage: any;
}) {
  return (
    <div className="mb-6">
      <div className="flex flex-col gap-1">
        <p className="app-label">Your library</p>
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {data.header.title}
        </h1>
      </div>

      <div className="search-zone relative mt-5 max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
        <input
          type="search"
          className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-mutedInk focus:border-leaf focus:ring-4 focus:ring-leaf/10"
          placeholder={data.header.search}
          onChange={(event) => searchForImage(event.target.value)}
        />
      </div>
    </div>
  );
}
