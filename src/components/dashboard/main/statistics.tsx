"use client";

import { useEffect, useMemo, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useLibrary } from "@/contexts/library-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { formatFileSize } from "@/lib/utils";

const COLORS = ["#3F6B43", "#7DAE78", "#D6E88A", "#E7B75A", "#A8C3A0", "#5F7D5C"];

export default function Statistics({ text }: { text: any }) {
  const { images, storageUsed } = useLibrary();
  const { identity } = useIdentity();
  const [data, setData] = useState<{ type: string; size: number }[]>([]);
  const [totalSize, setTotalSize] = useState(0);

  useEffect(() => {
    const typeSizeMap: { [key: string]: number } = {};
    images.forEach((file) => {
      const ext = file.type.split("/").pop() || "unknown";
      if (!typeSizeMap[ext]) typeSizeMap[ext] = 0;
      typeSizeMap[ext] += file.size;
    });
    const result = Object.entries(typeSizeMap).map(([type, size]) => ({ type, size }));
    const total = result.reduce((sum, item) => sum + item.size, 0);
    setData(result);
    setTotalSize(total);
  }, [images]);

  const costFileSize = (size: number) => Number((size / 1073741824) * 0.6).toFixed(4);

  const chartData = useMemo(
    () =>
      data.map((item) => ({
        name: item.type.toUpperCase(),
        value: +((item.size / Math.max(totalSize, 1)) * 100).toFixed(2),
      })),
    [data, totalSize]
  );

  const limit = identity?.limits.normalBytes ?? null;
  const percent = limit ? Math.min(100, (storageUsed / limit) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="app-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="app-label">{text.statistics.breakdown ?? "File types"}</p>
            <h2 className="mt-1 text-base font-semibold text-ink">{text.statistics.title}</h2>
          </div>
          <span className="app-badge-accent shrink-0">{text.statistics.live ?? "Live"}</span>
        </div>

        {chartData.length > 0 ? (
          <div className="mt-2" id="image-storage-chart">
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `${value}%`}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #E3E8DE",
                    fontSize: 12,
                    color: "#1E241F",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-mutedInk">
            {text.statistics.empty ?? "Upload images to see your storage breakdown."}
          </p>
        )}

        {chartData.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chartData.map((item, index) => (
              <span key={item.name} className="app-badge">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {limit !== null && (
        <div className="app-card p-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="i18n-ellipsis font-medium text-ink-soft">{text.statistics.used}</span>
            <span className="shrink-0 whitespace-nowrap font-semibold text-ink">
              {formatFileSize(storageUsed)} {text.statistics.of ?? "of"} {formatFileSize(limit)}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line/60">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                percent >= 100 ? "bg-red-500" : percent >= 80 ? "bg-amberAccent" : "bg-leaf"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="app-card p-4">
          <p className="text-[11px] font-medium text-mutedInk">{text.statistics.used}</p>
          <p className="mt-1 text-lg font-bold text-ink">{formatFileSize(storageUsed)}</p>
        </div>
        <div className="app-card p-4">
          <p className="text-[11px] font-medium text-mutedInk">{text.statistics.saved}</p>
          <p className="mt-1 text-lg font-bold text-ink">${costFileSize(totalSize)}</p>
        </div>
      </div>

      <div className="app-card p-4">
        <p className="text-[11px] font-medium text-mutedInk">{text.statistics.files ?? "Files"}</p>
        <p className="mt-1 text-lg font-bold text-ink">{images.length}</p>
      </div>
    </div>
  );
}
